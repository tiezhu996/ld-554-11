import { useLeaveRequestStore } from '@/stores/leaveRequestStore';

export function useLeaveRequest() {
  const store = useLeaveRequestStore();
  return { leaveRequests: store, loadLeaveRequests: store.load };
}
