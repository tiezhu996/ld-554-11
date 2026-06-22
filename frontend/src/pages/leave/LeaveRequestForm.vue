<template>
  <el-form :model="form" label-width="88px">
    <el-form-item label="员工 ID"><el-input-number v-model="form.employeeId" :min="1" /></el-form-item>
    <el-form-item label="请假类型">
      <el-select v-model="form.type">
        <el-option v-for="(label, value) in LeaveTypeLabel" :key="value" :label="label" :value="value" />
      </el-select>
    </el-form-item>
    <el-form-item label="开始日期"><el-date-picker v-model="form.startDate" value-format="YYYY-MM-DD" /></el-form-item>
    <el-form-item label="结束日期"><el-date-picker v-model="form.endDate" value-format="YYYY-MM-DD" /></el-form-item>
    <el-form-item label="请假事由"><el-input v-model="form.reason" type="textarea" :rows="3" /></el-form-item>
    <el-form-item label="门店"><StoreSelector @change="(value) => form.storeId = Number(value)" /></el-form-item>
    <el-button type="primary" @click="$emit('submit', form)">提交申请</el-button>
  </el-form>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import StoreSelector from '@/components/common/StoreSelector.vue';
import { LeaveTypeLabel } from '@/constants/enums';

defineEmits<{ submit: [Record<string, unknown>] }>();
const form = reactive({ employeeId: 1, type: 'ANNUAL', startDate: '', endDate: '', reason: '', storeId: 1 });
</script>
