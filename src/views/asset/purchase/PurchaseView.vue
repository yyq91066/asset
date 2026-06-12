<template>
  <div
    class="app-container purchase-page"
    v-loading="loading"
  >
    <div class="page-actions">
      <el-button
        type="primary"
        @click="submitPurchaseFlowClick"
        >提交流程</el-button
      >
      <el-button
        type="primary"
        @click="handleEdit"
        v-hasPermi="['purchase:purchase:edit']"
        >编辑</el-button
      >
      <el-button
        type="danger"
        @click="handleDelete"
        v-hasPermi="['purchase:purchase:remove']"
        >删除</el-button
      >
      <el-button @click="goBack">返回</el-button>
    </div>

    <h2 class="sheet-title">采购单</h2>
    <div class="sheet-grid basic-grid">
      <div class="sheet-label">标题</div>
      <div class="sheet-value span-5">{{ form.title }}</div>
      <div class="sheet-label">类别</div>
      <div class="sheet-value">{{ form.category }}</div>
      <div class="sheet-label">申请单编号</div>
      <div class="sheet-value">{{ form.purchaseNo }}</div>
      <div class="sheet-label">申请人</div>
      <div class="sheet-value">{{ form.userName }}</div>
      <div class="sheet-label">申请日期</div>
      <div class="sheet-value">{{ parseTime(form.applyTime, '{y}-{m}-{d} {h}:{i}') }}</div>
    </div>

    <div class="detail-title">采购单明细</div>
    <el-table
      :data="detailList"
      border
      class="sheet-table"
    >
      <el-table-column
        label="序号"
        type="index"
        width="70"
        align="center"
      />
      <el-table-column
        label="资产名称"
        prop="assetName"
        min-width="160"
      />
      <el-table-column
        label="规格型号"
        prop="specModel"
        min-width="140"
      />
      <el-table-column
        label="单位"
        prop="unit"
        width="100"
      />
      <el-table-column
        label="采购数量"
        prop="purchaseQuantity"
        width="120"
        align="right"
      />
      <el-table-column
        label="单价"
        prop="unitPrice"
        width="120"
        align="right"
      />
      <el-table-column
        label="小计"
        prop="subtotal"
        width="120"
        align="right"
      />
      <el-table-column
        label="采购人"
        prop="purchaserName"
        width="140"
      />
      <el-table-column
        label="供应商"
        prop="supplierName"
        width="160"
      />
      <el-table-column
        label="采购日期"
        prop="purchaseTime"
        width="140"
        align="center"
      >
        <template #default="scope">{{ parseTime(scope.row.purchaseTime, '{y}-{m}-{d}') }}</template>
      </el-table-column>
      <el-table-column
        label="备注"
        prop="remark"
        min-width="150"
      />
    </el-table>

    <div class="sheet-grid extra-grid">
      <div class="sheet-label">合计</div>
      <div class="sheet-value">{{ totalAmountText }}</div>
      <div class="sheet-value span-4">（大写）{{ totalAmountText }}</div>
      <div class="sheet-label">采购事项</div>
      <div class="sheet-value span-5 multi-text">{{ form.purchaseMatter }}</div>
      <div class="sheet-label">附件</div>
      <div class="sheet-value span-5">{{ form.attachment }}</div>
    </div>
  </div>
</template>

<script setup name="PurchaseView">
  import { delPurchase, loadViewPurchase } from '@/api/asset/purchase/purchase.js';
  import { submitPurchaseFlow } from '@/api/asset/purchase/purchase.js';
  import { useRoute } from 'vue-router';
  const { proxy } = getCurrentInstance();
  const route = useRoute();
  const loading = ref(false);
  const form = ref({});
  const detailList = ref([]);
  const totalAmountText = computed(() => Number(form.value.totalAmount || 0).toFixed(2));

  function submitPurchaseFlowClick() {
    submitPurchaseFlow(route.params.guid)
      .then(() => {
        proxy.$modal.msgSuccess('提交成功');
        goBack();
      })
      .catch((error) => {
        proxy.$modal.msgError(error?.msg || '提交失败');
      });
  }

  function loadDetail() {
    loading.value = true;
    loadViewPurchase(route.params.guid)
      .then((response) => {
        form.value = response.data || {};
        detailList.value = form.value.assetPurchaseDetailList || [];
      })
      .catch((error) => {
        proxy.$modal.msgError(error?.msg || '加载资产采购详情失败');
      })
      .finally(() => {
        loading.value = false;
      });
  }
  function handleEdit() {
    proxy.$router.push({ path: '/asset/purchase-update/' + route.params.guid });
  }
  function handleDelete() {
    proxy.$modal
      .confirm('是否确认删除当前资产采购单？')
      .then(() => delPurchase(route.params.guid))
      .then(() => {
        proxy.$modal.msgSuccess('删除成功');
        goBack();
      })
      .catch(() => {});
  }
  function goBack() {
    proxy.$tab.closeOpenPage({ path: '/asset/purchase' });
  }

  loadDetail();
</script>

<style scoped>
  .purchase-page {
    background: #fff;
  }
  .page-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-bottom: 18px;
  }
  .sheet-title {
    text-align: center;
    margin: 8px 0 32px;
    font-size: 22px;
    font-weight: 700;
  }
  .sheet-grid {
    display: grid;
    grid-template-columns: 150px 1fr 150px 1fr 150px 1fr;
    border-top: 1px solid #dcdfe6;
    border-left: 1px solid #dcdfe6;
  }
  .sheet-label,
  .sheet-value {
    min-height: 42px;
    border-right: 1px solid #dcdfe6;
    border-bottom: 1px solid #dcdfe6;
    display: flex;
    align-items: center;
    padding: 0 10px;
  }
  .sheet-label {
    background: #f5f7fa;
    font-weight: 600;
  }
  .span-4 {
    grid-column: span 4;
  }
  .span-5 {
    grid-column: span 5;
  }
  .detail-title {
    border: 1px solid #dcdfe6;
    border-top: 0;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f5f7fa;
    font-weight: 600;
  }
  .sheet-table {
    width: 100%;
  }
  .extra-grid {
    margin-top: 0;
  }
  .multi-text {
    min-height: 90px;
    align-items: flex-start;
    padding-top: 10px;
    white-space: pre-wrap;
  }
</style>
