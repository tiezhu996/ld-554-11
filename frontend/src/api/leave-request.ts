import { request } from '@/utils/request';

export function fetchLeaveRequests(params = {}) {
  return request.get('/leave-requests', { params });
}

export function createLeaveRequest(data: Record<string, unknown>) {
  return request.post('/leave-requests', data);
}

export function approveLeaveRequest(id: number) {
  return request.put(`/leave-requests/${id}/approve`);
}

export function rejectLeaveRequest(id: number, rejectReason: string) {
  return request.put(`/leave-requests/${id}/reject`, { rejectReason });
}
