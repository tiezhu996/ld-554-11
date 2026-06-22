import { defineStore } from 'pinia';
import { fetchLeaveRequests } from '@/api/leave-request';
import type { LeaveRequest } from '@/types/leave-request';

export const useLeaveRequestStore = defineStore('leaveRequests', {
  state: () => ({ list: [] as LeaveRequest[], total: 0 }),
  actions: {
    async load(params = {}) {
      const response = await fetchLeaveRequests(params) as { data: { list: LeaveRequest[]; total: number } };
      this.list = response.data.list;
      this.total = response.data.total;
    }
  }
});
