<template>
  <el-descriptions :column="1" border>
    <el-descriptions-item label="姓名">{{ employee?.name }}</el-descriptions-item>
    <el-descriptions-item label="工号">{{ employee?.employeeNo }}</el-descriptions-item>
    <el-descriptions-item label="部门">{{ employee?.department }}</el-descriptions-item>
    <el-descriptions-item label="职位">{{ employee?.position }}</el-descriptions-item>
    <el-descriptions-item label="薪资">{{ money(employee?.salary ?? 0) }}</el-descriptions-item>
  </el-descriptions>
  <div v-if="leaveList.length" class="leave-timeline">
    <h3>请假记录</h3>
    <el-timeline>
      <el-timeline-item
        v-for="item in leaveList"
        :key="item.id"
        :type="item.status === 'APPROVED' ? 'success' : item.status === 'REJECTED' ? 'danger' : 'warning'"
        :timestamp="`${item.startDate} ~ ${item.endDate}`"
      >
        {{ LeaveTypeLabel[item.type as keyof typeof LeaveTypeLabel] }} - {{ item.reason }}
        <el-tag size="small" :type="item.status === 'APPROVED' ? 'success' : item.status === 'REJECTED' ? 'danger' : 'warning'" style="margin-left:8px">
          {{ LeaveRequestStatusLabel[item.status as keyof typeof LeaveRequestStatusLabel] }}
        </el-tag>
      </el-timeline-item>
    </el-timeline>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Employee } from '@/types/employee';
import { money } from '@/utils/format';
import { LeaveTypeLabel, LeaveRequestStatusLabel } from '@/constants/enums';

const props = defineProps<{ employee: Employee & { LeaveRequests?: any[] } | null }>();
const leaveList = computed(() => props.employee?.LeaveRequests ?? []);
</script>

<style scoped>
.leave-timeline {
  margin-top: 18px;
}

.leave-timeline h3 {
  margin: 0 0 12px;
  font-size: 16px;
}
</style>
