import { Router } from 'express';
import * as controller from '../controllers/leave-request.controller.js';
import { UserRole } from '../constants/enums.js';
import { auditMiddleware } from '../middlewares/audit.middleware.js';
import { requireRoles } from '../middlewares/rbac.middleware.js';
import { requireFields } from '../middlewares/validator.middleware.js';

export const leaveRequestRoutes = Router();

leaveRequestRoutes.get('/', controller.index);
leaveRequestRoutes.post('/', requireRoles([UserRole.OWNER, UserRole.MANAGER, UserRole.EMPLOYEE]), requireFields(['employeeId', 'type', 'startDate', 'endDate', 'reason', 'storeId']), auditMiddleware('CREATE_LEAVE_REQUEST', 'leave_requests'), controller.create);
leaveRequestRoutes.put('/:id/approve', requireRoles([UserRole.OWNER, UserRole.MANAGER]), auditMiddleware('APPROVE_LEAVE_REQUEST', 'leave_requests'), controller.approve);
leaveRequestRoutes.put('/:id/reject', requireRoles([UserRole.OWNER, UserRole.MANAGER]), auditMiddleware('REJECT_LEAVE_REQUEST', 'leave_requests'), controller.reject);
