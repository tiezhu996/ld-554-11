import type { NextFunction, Request, Response } from 'express';
import * as leaveRequestService from '../services/leave-request.service.js';
import { created, success } from '../utils/response.js';

export async function index(req: Request, res: Response, next: NextFunction) {
  try {
    success(res, await leaveRequestService.listLeaveRequests(req.query, req.user));
  } catch (error) {
    next(error);
  }
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    created(res, await leaveRequestService.createLeaveRequest(req.body));
  } catch (error) {
    next(error);
  }
}

export async function approve(req: Request, res: Response, next: NextFunction) {
  try {
    success(res, await leaveRequestService.approveLeaveRequest(Number(req.params.id), req.user?.employeeId ?? 0));
  } catch (error) {
    next(error);
  }
}

export async function reject(req: Request, res: Response, next: NextFunction) {
  try {
    success(res, await leaveRequestService.rejectLeaveRequest(Number(req.params.id), req.user?.employeeId ?? 0, req.body.rejectReason ?? ''));
  } catch (error) {
    next(error);
  }
}
