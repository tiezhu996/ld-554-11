export const leaveRoutes = [
  { path: '/leave', name: 'leave', component: () => import('@/pages/leave/LeaveRequestList.vue'), meta: { roles: ['OWNER', 'MANAGER', 'EMPLOYEE'] } }
];
