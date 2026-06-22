import { Op, type WhereOptions } from 'sequelize';
import { LeaveRequest, Employee, Store, Shift } from '../models/index.js';
import { LeaveRequestStatus, UserRole } from '../constants/enums.js';
import { getPagination } from '../utils/pagination.js';
import { storeScope } from './scope.service.js';
import type { AuthUser } from '../types/request.js';

export async function listLeaveRequests(query: Record<string, unknown>, user?: AuthUser) {
  const { page, pageSize, limit, offset } = getPagination(query);
  const where: WhereOptions = {};
  if (user?.role === UserRole.EMPLOYEE && user.employeeId) {
    Object.assign(where, { employeeId: user.employeeId });
  } else {
    Object.assign(where, { ...storeScope(user) });
  }
  if (query.status) Object.assign(where, { status: query.status });
  if (query.type) Object.assign(where, { type: query.type });
  if (query.employeeId) Object.assign(where, { employeeId: query.employeeId });
  const { rows, count } = await LeaveRequest.findAndCountAll({
    where,
    limit,
    offset,
    include: [
      { model: Employee },
      { model: Store },
      { model: Employee, as: 'approver' }
    ],
    order: [['id', 'DESC']]
  });
  return { list: rows, total: count, page, pageSize };
}

export async function createLeaveRequest(payload: Record<string, unknown>) {
  return LeaveRequest.create(payload as never);
}

export async function approveLeaveRequest(id: number, approverId: number) {
  const leave = await LeaveRequest.findByPk(id);
  if (!leave) throw Object.assign(new Error('请假申请不存在'), { status: 404 });
  if (leave.status !== LeaveRequestStatus.PENDING) throw Object.assign(new Error('该申请已处理'), { status: 400 });
  await leave.update({
    status: LeaveRequestStatus.APPROVED,
    approvedBy: approverId,
    approvedAt: new Date().toISOString()
  });
  await autoAvoidShifts(leave.employeeId, leave.startDate, leave.endDate, leave.storeId);
  return leave;
}

export async function rejectLeaveRequest(id: number, approverId: number, rejectReason: string) {
  const leave = await LeaveRequest.findByPk(id);
  if (!leave) throw Object.assign(new Error('请假申请不存在'), { status: 404 });
  if (leave.status !== LeaveRequestStatus.PENDING) throw Object.assign(new Error('该申请已处理'), { status: 400 });
  return leave.update({
    status: LeaveRequestStatus.REJECTED,
    approvedBy: approverId,
    approvedAt: new Date().toISOString(),
    rejectReason
  });
}

async function autoAvoidShifts(employeeId: number, startDate: string, endDate: string, storeId: number) {
  await Shift.update(
    { shiftType: 'REST', startTime: '00:00:00', endTime: '00:00:00', status: 'CONFIRMED' },
    {
      where: {
        employeeId,
        storeId,
        date: { [Op.between]: [startDate, endDate] },
        shiftType: { [Op.ne]: 'REST' }
      }
    }
  );
}
