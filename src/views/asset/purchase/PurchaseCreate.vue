<template>
  <div class="app-container purchase-page">
    <div class="page-actions">
      <el-button
        :loading="saving"
        @click="submitForm('0')"
        >暂存</el-button
      >
      <el-button
        type="primary"
        :loading="saving"
        @click="submitForm('1')"
        >提交</el-button
      >
      <el-button @click="goBack">返回</el-button>
    </div>

    <el-form
      ref="purchaseRef"
      :model="form"
      :rules="rules"
      class="sheet-form"
    >
      <h2 class="sheet-title">采购单</h2>

      <div class="sheet-grid basic-grid">
        <div class="sheet-label required">标题</div>
        <div class="sheet-field span-5">
          <el-form-item prop="title"
            ><el-input
              v-model="form.title"
              placeholder="请输入采购单标题"
          /></el-form-item>
        </div>
        <div class="sheet-label">类别</div>
        <div class="sheet-value">{{ form.category }}</div>
        <div class="sheet-label">申请单编号</div>
        <div class="sheet-value muted">{{ '（提交时系统自动生成）' }}</div>
        <div class="sheet-label">申请人</div>
        <div class="sheet-value muted">{{ '（提交时系统自动生成）' }}</div>

        <div class="sheet-label">申请日期</div>
        <div class="sheet-field">
          <el-date-picker
            v-model="form.applyTime"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            placeholder="请选择申请日期"
            class="full-width"
            disabled
          />
        </div>
      </div>

      <div class="asset-pick-row">
        <span class="asset-pick-label">采购单明细</span>
        <el-button
          type="primary"
          @click="selectApply"
          >选择申购单</el-button
        >
        <el-button
          type="primary"
          @click="handleAddDetail"
          >新增明细</el-button
        >
        <el-button @click="handleImportExcel">Excel导入</el-button>
        <el-button @click="handleDownloadTemplate">Excel模板下载</el-button>
      </div>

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
          ><template #default="scope"
            ><el-input
              v-model="scope.row.assetName"
              placeholder="资产名称" /></template
        ></el-table-column>
        <el-table-column
          label="规格型号"
          prop="specModel"
          min-width="140"
          ><template #default="scope"
            ><el-input
              v-model="scope.row.specModel"
              placeholder="规格型号" /></template
        ></el-table-column>
        <el-table-column
          label="单位"
          prop="unit"
          width="100"
          ><template #default="scope"
            ><el-input
              v-model="scope.row.unit"
              placeholder="单位" /></template
        ></el-table-column>
        <el-table-column
          label="采购数量"
          prop="purchaseQuantity"
          width="130"
          ><template #default="scope"
            ><el-input-number
              v-model="scope.row.purchaseQuantity"
              :min="0"
              :precision="2"
              :controls="false"
              @change="recalcRow(scope.row)" /></template
        ></el-table-column>
        <el-table-column
          label="单价"
          prop="unitPrice"
          width="130"
          ><template #default="scope"
            ><el-input-number
              v-model="scope.row.unitPrice"
              :min="0"
              :precision="2"
              :controls="false"
              @change="recalcRow(scope.row)" /></template
        ></el-table-column>
        <el-table-column
          label="小计"
          prop="subtotal"
          width="130"
          ><template #default="scope"
            ><el-input-number
              v-model="scope.row.subtotal"
              :min="0"
              :precision="2"
              :controls="false" /></template
        ></el-table-column>
        <el-table-column
          label="采购人"
          prop="purchaserName"
          min-width="140"
          ><template #default="scope"
            ><el-input
              v-model="scope.row.purchaserName"
              placeholder="采购人" /></template
        ></el-table-column>
        <el-table-column
          label="供应商"
          prop="supplierName"
          min-width="160"
          ><template #default="scope"
            ><el-input
              v-model="scope.row.supplierName"
              placeholder="供应商"
              ><template #append
                ><el-button
                  icon="Search"
                  @click="chooseSupplier(scope.row)" /></template></el-input></template
        ></el-table-column>
        <el-table-column
          label="采购日期"
          prop="purchaseTime"
          width="160"
          ><template #default="scope"
            ><el-date-picker
              v-model="scope.row.purchaseTime"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="采购日期"
              class="table-date" /></template
        ></el-table-column>
        <el-table-column
          label="备注"
          prop="remark"
          min-width="150"
          ><template #default="scope"
            ><el-input
              v-model="scope.row.remark"
              placeholder="备注" /></template
        ></el-table-column>
        <el-table-column
          label="操作"
          width="80"
          align="center"
          fixed="right"
          ><template #default="{ $index }"
            ><el-button
              link
              type="danger"
              icon="CircleClose"
              @click="handleDeleteDetail($index)" /></template
        ></el-table-column>
      </el-table>

      <div class="sheet-grid extra-grid">
        <div class="sheet-label">合计</div>
        <div class="sheet-value">{{ totalAmountText }}</div>
        <div class="sheet-value span-4">（大写）{{ totalAmountText }}</div>
        <div class="sheet-label">采购事项</div>
        <div class="sheet-field span-5">
          <el-form-item prop="purchaseMatter"
            ><el-input
              v-model="form.purchaseMatter"
              type="textarea"
              :rows="4"
              placeholder="请输入采购事项"
          /></el-form-item>
        </div>
        <div class="sheet-label">附件</div>
        <div class="sheet-field span-5"><file-upload v-model="form.attachment" /></div>
      </div>
    </el-form>
    <select-apply-dialog
      v-model="selectApplyOpen"
      :query-params="applyQueryParams"
      @select="handleApplySelected"
    />
  </div>
</template>

<script setup name="PurchaseCreate">
  import { addPurchase, loadAddPurchase, listApplyItemToBePurchase } from '@/api/asset/purchase/purchase.js';
  import SelectApplyDialog from './SelectApplyDialog.vue';
  import { parseTime } from '@/utils/ruoyi.js';

  const { proxy } = getCurrentInstance();
  const saving = ref(false);
  const form = ref(emptyForm());
  const detailList = ref([emptyDetail()]);
  const rules = { title: [{ required: true, message: '标题不能为空', trigger: 'blur' }] };

  const totalAmount = computed(() => detailList.value.reduce((sum, item) => sum + Number(item.subtotal || 0), 0));
  const totalAmountText = computed(() => totalAmount.value.toFixed(2));

  const applyQueryParams = ref({});
  const selectApplyItem = ref(false);
  function nowText() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
  }
  function dateText() {
    return nowText().slice(0, 10);
  }
  function emptyForm() {
    return {
      applyId: null,
      guid: null,
      title: '',
      category: '蓝悦集团/财务管理/固定资产管理/采购单模板',
      purchaseNo: '',
      userName: '',
      applyTime: parseTime(new Date(), '{y}-{m}-{d} {h}:{i}:{s}'),
      status: '0',
      totalAmount: 0,
      purchaseMatter: '',
      attachment: '',
    };
  }
  function emptyDetail() {
    return {
      applyId: '',
      assetName: '',
      specModel: '',
      unit: '',
      purchaseQuantity: 1,
      unitPrice: 0,
      subtotal: 0,
      purchaserName: '',
      supplierName: '',
      purchaseTime: dateText(),
      remark: '',
      status: 0,
    };
  }
  const selectApplyOpen = ref(false);
  function recalcRow(row) {
    row.subtotal = Number(row.purchaseQuantity || 0) * Number(row.unitPrice || 0);
  }
  function handleAddDetail() {
    detailList.value.push(emptyDetail());
  }
  function selectApply() {
    selectApplyOpen.value = true;
  }
  //子组件emit 父组件@select接收 执行此函数 回填数据
  function handleApplySelected(apply) {
    if (!apply) return;
    form.value.applyId = apply.applyId;
    // form.value.applyNo = apply.applyNo;
    // form.value.purchaseMatter = form.value.purchaseMatter || apply.applyReason || '';
    // form.value.title = form.value.title || apply.title || '';
    listApplyItemToBePurchase(apply.applyId)
      .then((data) => {
        const rows = data.rows || [];
        selectApplyItem.value = rows;
        if (rows.length === 0) {
          proxy.$modal.msgWarning('该采购单已完成');
        }
        detailList.value = rows.length
          ? rows.map((item) => ({
              ...emptyDetail(),
              applyId: apply.applyId,
              assetApplyId: apply.applyId,
              assetApplyDetailId: item.itemId,
              assetName: item.assetName || '',
              specModel: item.specModel || '',
              unit: item.unit || '',
              applyQuantity: item.quantity ?? 0,
              purchaseQuantity: item.quantity ?? 0,
              unitPrice: item.estimatedPrice ?? 0,
              subtotal: item.subtotal ?? 0,
              remark: item.remark || '',
            }))
          : [emptyDetail()];
      })
      .catch((error) => {
        proxy.$modal.msgError(error?.msg || '加载申购明细失败');
      });
  }
  function handleDeleteDetail(index) {
    detailList.value.splice(index, 1);
  }
  function chooseSupplier(row) {
    proxy
      .$prompt('请输入供应商名称', '选择供应商', { confirmButtonText: '确定', cancelButtonText: '取消', inputValue: row.supplierName || '' })
      .then(({ value }) => {
        row.supplierName = value;
      })
      .catch(() => {});
  }
  function handleImportExcel() {
    proxy.$modal.msgWarning('Excel导入接口暂未接入');
  }
  function handleDownloadTemplate() {
    proxy.$modal.msgWarning('Excel模板下载暂未接入');
  }
  function submitForm(status) {
    proxy.$refs.purchaseRef.validate((valid) => {
      if (!valid) return;
      saving.value = true;
      detailList.value.forEach(recalcRow);
      form.value.status = status;
      form.value.totalAmount = totalAmount.value;
      form.value.assetPurchaseDetailList = detailList.value;
      addPurchase(form.value)
        .then(() => {
          proxy.$modal.msgSuccess(status === '1' ? '提交成功' : '暂存成功');
          goBack();
        })
        .catch((error) => {
          proxy.$modal.msgError(error?.msg || '保存资产采购失败');
        })
        .finally(() => {
          saving.value = false;
        });
    });
  }
  function goBack() {
    proxy.$tab.closeOpenPage({ path: '/asset/purchase' });
  }

  loadAddPurchase().catch(() => {});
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
  .sheet-form {
    color: #303133;
  }
  .sheet-grid {
    display: grid;
    grid-template-columns: 150px 1fr 150px 1fr 150px 1fr;
    border-top: 1px solid #dcdfe6;
    border-left: 1px solid #dcdfe6;
  }
  .sheet-label,
  .sheet-value,
  .sheet-field {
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
  .required::after {
    content: '*';
    color: #f56c6c;
    margin-left: 4px;
  }
  .sheet-field :deep(.el-form-item) {
    width: 100%;
    margin-bottom: 0;
  }
  .span-4 {
    grid-column: span 4;
  }
  .span-5 {
    grid-column: span 5;
  }
  .muted {
    color: #606266;
  }
  .full-width {
    width: 100%;
  }
  .asset-pick-row {
    display: flex;
    align-items: center;
    gap: 12px;
    border: 1px solid #dcdfe6;
    border-top: 0;
    padding: 8px 10px;
  }
  .asset-pick-label {
    width: 120px;
    font-weight: 600;
  }
  .sheet-table {
    width: 100%;
  }
  .sheet-table :deep(.el-input-number) {
    width: 100%;
  }
  .table-date {
    width: 140px;
  }
  .extra-grid {
    margin-top: 0;
  }
</style>
