import type { LeaveType, LeaveRequestStatus } from '@/constants/enums';

export interface LeaveRequest {
  id: number;
  employeeId: number;
  type: keyof typeof LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: keyof typeof LeaveRequestStatus;
  approvedBy: number | null;
  approvedAt: string | null;
  rejectReason: string | null;
  storeId: number;
  employee?: { name: string; employeeNo: string };
  approver?: { name: string; employeeNo: string };
  createdAt: string;
}
