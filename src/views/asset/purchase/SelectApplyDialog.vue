<template>
  <el-dialog
    v-model="visible"
    title="选择申购单"
    width="900px"
    append-to-body
    @open="getList"
    @closed="handleClosed"
  >
    <div v-loading="loading">
      <el-table
        :data="applyList"
        border
        highlight-current-row
        class="apply-table"
        @current-change="handleCurrentChange"
        @row-dblclick="handleRowDblclick"
      >
        <el-table-column
          label="序号"
          type="index"
          width="70"
          align="center"
        />
        <el-table-column
          label="标题"
          prop="title"
          min-width="180"
          show-overflow-tooltip
        />
        <el-table-column
          label="申购单编号"
          prop="applyNo"
          width="160"
          show-overflow-tooltip
        />
        <el-table-column
          label="申请人"
          prop="applyUser"
          width="120"
          show-overflow-tooltip
        />
        <el-table-column
          label="申请日期"
          prop="applyDate"
          width="160"
        >
          <template #default="{ row }">
            {{ formatDate(row.applyDate) }}
          </template>
        </el-table-column>
        <el-table-column
          label="合计金额"
          prop="totalAmount"
          width="120"
          align="right"
        >
          <template #default="{ row }">
            {{ amountText(row.totalAmount) }}
          </template>
        </el-table-column>
      </el-table>
    </div>

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button
        type="primary"
        :disabled="!currentApply"
        @click="handleConfirm"
        >确定</el-button
      >
    </template>
  </el-dialog>
</template>

<script setup name="SelectApplyDialog">
  import { availableApplyList } from '@/api/asset/purchase/purchase.js';

  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    queryParams: {
      type: Object,
      default: () => ({}),
    },
  });

  const emit = defineEmits(['update:modelValue', 'select']);
  const { proxy } = getCurrentInstance();

  const loading = ref(false);
  const applyList = ref([]);
  const currentApply = ref(null);

  const visible = computed({
    get() {
      return props.modelValue;
    },
    set(value) {
      emit('update:modelValue', value);
    },
  });

  function getList() {
    loading.value = true;
    currentApply.value = null;
    availableApplyList(props.queryParams)
      .then((res) => {
        applyList.value = res.rows || [];
      })
      .catch((error) => {
        proxy.$modal.msgError(error?.message || '查询申购单失败');
      })
      .finally(() => {
        loading.value = false;
      });
  }

  function handleCurrentChange(row) {
    currentApply.value = row;
  }

  function handleRowDblclick(row) {
    currentApply.value = row;
    handleConfirm();
  }

  function handleConfirm() {
    if (!currentApply.value) {
      proxy.$modal.msgWarning('请选择申购单');
      return;
    }
    emit('select', currentApply.value);
    visible.value = false;
  }

  function handleClosed() {
    currentApply.value = null;
  }

  function formatDate(value) {
    if (!value) return '-';
    return proxy.parseTime ? proxy.parseTime(value, '{y}-{m}-{d}') : String(value).slice(0, 10);
  }

  function amountText(value) {
    const amount = Number(value || 0);
    return Number.isNaN(amount) ? '-' : amount.toFixed(2);
  }
</script>

<style scoped>
  .apply-table {
    width: 100%;
  }
</style>
