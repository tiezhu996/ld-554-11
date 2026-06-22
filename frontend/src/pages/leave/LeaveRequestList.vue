<template>
  <AppLayout>
    <div class="page-title">
      <h1>请假申请</h1>
      <el-button type="primary" :icon="Plus" @click="formVisible = true">申请请假</el-button>
    </div>
    <div class="panel filters">
      <el-select v-model="filters.status" placeholder="状态" clearable>
        <el-option v-for="(label, value) in LeaveRequestStatusLabel" :key="value" :label="label" :value="value" />
      </el-select>
      <el-select v-model="filters.type" placeholder="类型" clearable>
        <el-option v-for="(label, value) in LeaveTypeLabel" :key="value" :label="label" :value="value" />
      </el-select>
      <el-button @click="load">筛选</el-button>
    </div>
    <div class="panel">
      <el-table :data="leaveRequests.list" row-key="id">
        <el-table-column label="员工" min-width="140">
          <template #default="{ row }">
            <EmployeeAvatar :name="row.employee?.name ?? `员工 ${row.employeeId}`" :employee-no="row.employee?.employeeNo ?? 'EMP'" size="sm" />
          </template>
        </el-table-column>
        <el-table-column label="类型" width="90">
          <template #default="{ row }">
            <el-tag>{{ LeaveTypeLabel[row.type as keyof typeof LeaveTypeLabel] }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="起止时间" min-width="180">
          <template #default="{ row }">{{ row.startDate }} ~ {{ row.endDate }}</template>
        </el-table-column>
        <el-table-column prop="reason" label="事由" min-width="160" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.status)">{{ LeaveRequestStatusLabel[row.status as keyof typeof LeaveRequestStatusLabel] }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-permission="['OWNER','MANAGER']" label="操作" width="180">
          <template #default="{ row }">
            <el-button v-if="row.status === 'PENDING'" type="success" text @click="handleApprove(row.id)">通过</el-button>
            <el-button v-if="row.status === 'PENDING'" type="danger" text @click="openReject(row)">驳回</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <el-drawer v-model="formVisible" title="申请请假"><LeaveRequestForm @submit="save" /></el-drawer>
    <el-dialog v-model="rejectVisible" title="驳回原因" width="420px">
      <el-input v-model="rejectReason" type="textarea" :rows="3" placeholder="请输入驳回原因" />
      <template #footer>
        <el-button @click="rejectVisible = false">取消</el-button>
        <el-button type="danger" @click="handleReject">确认驳回</el-button>
      </template>
    </el-dialog>
  </AppLayout>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { Plus } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import AppLayout from '@/components/layout/AppLayout.vue';
import EmployeeAvatar from '@/components/common/EmployeeAvatar.vue';
import LeaveRequestForm from './LeaveRequestForm.vue';
import { LeaveTypeLabel, LeaveRequestStatusLabel } from '@/constants/enums';
import { approveLeaveRequest, rejectLeaveRequest, createLeaveRequest } from '@/api/leave-request';
import { useLeaveRequestStore } from '@/stores/leaveRequestStore';

const leaveRequests = useLeaveRequestStore();
const filters = reactive<Record<string, unknown>>({});
const formVisible = ref(false);
const rejectVisible = ref(false);
const rejectReason = ref('');
const rejectTargetId = ref<number>(0);

function statusTagType(status: string) {
  if (status === 'APPROVED') return 'success';
  if (status === 'REJECTED') return 'danger';
  return 'warning';
}

async function load() {
  await leaveRequests.load(filters);
}

async function save(payload: Record<string, unknown>) {
  await createLeaveRequest(payload);
  formVisible.value = false;
  ElMessage.success('请假申请已提交');
  await load();
}

function openReject(row: { id: number }) {
  rejectTargetId.value = row.id;
  rejectReason.value = '';
  rejectVisible.value = true;
}

async function handleApprove(id: number) {
  await approveLeaveRequest(id);
  ElMessage.success('已通过');
  await load();
}

async function handleReject() {
  if (!rejectReason.value.trim()) {
    ElMessage.warning('请填写驳回原因');
    return;
  }
  await rejectLeaveRequest(rejectTargetId.value, rejectReason.value);
  rejectVisible.value = false;
  ElMessage.success('已驳回');
  await load();
}

onMounted(load);
</script>

<style scoped>
.filters {
  display: flex;
  gap: 12px;
  margin-bottom: 18px;
}
</style>
