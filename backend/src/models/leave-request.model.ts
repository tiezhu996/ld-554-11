import { DataTypes, Model, type CreationOptional, type InferAttributes, type InferCreationAttributes } from 'sequelize';
import { sequelize } from '../config/database.js';
import { LeaveType, LeaveRequestStatus, type LeaveTypeValue, type LeaveRequestStatusValue } from '../constants/enums.js';

export class LeaveRequest extends Model<InferAttributes<LeaveRequest>, InferCreationAttributes<LeaveRequest>> {
  declare id: CreationOptional<number>;
  declare employeeId: number;
  declare type: LeaveTypeValue;
  declare startDate: string;
  declare endDate: string;
  declare reason: string;
  declare status: LeaveRequestStatusValue;
  declare approvedBy: number | null;
  declare approvedAt: string | null;
  declare rejectReason: string | null;
  declare storeId: number;
}

LeaveRequest.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    type: { type: DataTypes.ENUM(...Object.values(LeaveType)), allowNull: false },
    startDate: { type: DataTypes.DATEONLY, allowNull: false },
    endDate: { type: DataTypes.DATEONLY, allowNull: false },
    reason: { type: DataTypes.TEXT, allowNull: false },
    status: { type: DataTypes.ENUM(...Object.values(LeaveRequestStatus)), allowNull: false, defaultValue: LeaveRequestStatus.PENDING },
    approvedBy: { type: DataTypes.INTEGER, allowNull: true },
    approvedAt: { type: DataTypes.DATE, allowNull: true },
    rejectReason: { type: DataTypes.TEXT, allowNull: true },
    storeId: { type: DataTypes.INTEGER, allowNull: false }
  },
  { sequelize, tableName: 'leave_requests' }
);
