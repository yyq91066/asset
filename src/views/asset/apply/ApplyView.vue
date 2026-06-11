<template>
  <div class="app-container asset-apply-detail">
    <div class="detail-toolbar">
      <div>
        <div class="page-title">资产申购详情</div>
        <div class="page-subtitle">{{ form.applyNo || '-' }}</div>
      </div>
      <!-- 右侧按钮区域 -->
      <div class="page-actions">
        <el-button
          icon="Back"
          @click="closePage"
        >
          返回
        </el-button>

        <el-button
          v-if="form.status === 'DRAFT'"
          type="primary"
          icon="Promotion"
          @click="submitFlow"
        >
          提交流程
        </el-button>
      </div>
    </div>

    <el-skeleton
      :loading="loading"
      animated
      :rows="8"
    >
      <el-descriptions
        title="基本信息"
        :column="2"
        border
      >
        <el-descriptions-item label="标题">{{ showValue(form.title) }}</el-descriptions-item>
        <el-descriptions-item label="类别">{{ showValue(form.category) }}</el-descriptions-item>
        <el-descriptions-item label="申购单编号">{{ showValue(form.applyNo) }}</el-descriptions-item>
        <el-descriptions-item label="文档状态">{{ statusText(form.status) }}</el-descriptions-item>
        <el-descriptions-item label="申请人">{{ showValue(form.applyUser) }}</el-descriptions-item>
        <el-descriptions-item label="申请部门">{{ showValue(form.applyDept) }}</el-descriptions-item>
        <el-descriptions-item label="申请日期">{{ parseTime(form.applyDate, '{y}-{m}-{d} {h}:{i}') || '-' }}</el-descriptions-item>
        <el-descriptions-item label="是否计划内">{{ planText(form.isPlan) }}</el-descriptions-item>
        <el-descriptions-item label="方式">{{ applyTypeText(form.applyType) }}</el-descriptions-item>
        <el-descriptions-item label="合计金额">{{ amountText(form.totalAmount) }}</el-descriptions-item>
        <el-descriptions-item
          label="申请事由"
          :span="2"
          >{{ showValue(form.applyReason) }}</el-descriptions-item
        >
        <el-descriptions-item
          label="采购询价意见"
          :span="2"
          >{{ showValue(form.purchaseOpinion) }}</el-descriptions-item
        >
        <el-descriptions-item
          label="备注"
          :span="2"
          >{{ showValue(form.remark) }}</el-descriptions-item
        >
      </el-descriptions>

      <div class="section-title">申购明细</div>
      <el-table
        :data="assetApplyItemList"
        border
      >
        <el-table-column
          label="序号"
          type="index"
          width="60"
          align="center"
        />
        <el-table-column
          label="资产名称"
          prop="assetName"
          min-width="160"
          show-overflow-tooltip
        />
        <el-table-column
          label="规格型号"
          prop="specModel"
          min-width="140"
          show-overflow-tooltip
        />
        <el-table-column
          label="单位"
          prop="unit"
          width="90"
          align="center"
        />
        <el-table-column
          label="申购数量"
          prop="quantity"
          width="110"
          align="right"
        />
        <el-table-column
          label="预估单价"
          prop="estimatedPrice"
          width="120"
          align="right"
        >
          <template #default="{ row }">{{ amountText(row.estimatedPrice) }}</template>
        </el-table-column>
        <el-table-column
          label="小计"
          prop="subtotal"
          width="120"
          align="right"
        >
          <template #default="{ row }">{{ amountText(row.subtotal) }}</template>
        </el-table-column>
        <el-table-column
          label="建议到货日期"
          prop="suggestArriveDate"
          width="140"
          align="center"
        >
          <template #default="{ row }">{{ parseTime(row.suggestArriveDate, '{y}-{m}-{d}') || '-' }}</template>
        </el-table-column>
        <el-table-column
          label="备注"
          prop="remark"
          min-width="160"
          show-overflow-tooltip
        />
      </el-table>
    </el-skeleton>
  </div>
</template>

<script setup name="ApplyView">
  import { loadViewApply, submitApplyFlow } from '@/api/asset/apply';
  import { parseTime } from '@/utils/ruoyi';

  const { proxy } = getCurrentInstance();
  const route = useRoute();

  const loading = ref(false);
  const form = ref({});
  const assetApplyItemList = ref([]);

  function submitFlow() {
    const applyId = route.params.applyId;
    proxy.$modal
      .confirm('确认要提交该资产申购流程吗？')
      .then(() => {
        return submitApplyFlow(applyId);
      })
      .then(() => {
        proxy.$modal.msgSuccess('提交成功');
        closePage();
      })
      .catch(() => {});
  }
  function getDetail() {
    loading.value = true;
    loadViewApply(route.params.applyId)
      .then((response) => {
        form.value = response.data || {};
        assetApplyItemList.value = form.value.assetApplyItemList || [];
      })
      .finally(() => {
        loading.value = false;
      });
  }
  /*
   * 改为按照来源返回*/
  function closePage() {
    const from = route.query.from;

    if (from === 'todo') {
      proxy.$tab.closeOpenPage({
        path: '/workflow/todo',
        query: {
          t: Date.now(),
        },
      });
      return;
    }

    proxy.$tab.closeOpenPage({
      path: '/asset/apply',
      query: {
        t: Date.now(),
        pageNum: route.query.pageNum,
      },
    });
  }
  function showValue(value) {
    return value === null || value === undefined || value === '' ? '-' : value;
  }

  function amountText(value) {
    return Number(value || 0).toFixed(2);
  }

  function planText(value) {
    return String(value) === '1' ? '是' : String(value) === '0' ? '否' : '-';
  }

  function applyTypeText(value) {
    return String(value) === '0' ? '新购' : String(value) === '1' ? '内部调拨' : '-';
  }

  function statusText(value) {
    const statusMap = {
      0: '暂存',
      1: '已提交',
    };
    return statusMap[value] || showValue(value);
  }

  getDetail();
</script>

<style scoped>
  .asset-apply-detail {
    background: #fff;
  }

  .detail-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 18px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e5e6eb;
  }

  .page-title {
    color: #303133;
    font-size: 18px;
    font-weight: 600;
  }

  .page-subtitle {
    margin-top: 4px;
    color: #909399;
    font-size: 13px;
  }

  .section-title {
    margin: 20px 0 12px;
    color: #303133;
    font-size: 16px;
    font-weight: 600;
  }
</style>
