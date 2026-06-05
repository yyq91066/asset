<template>
  <div class="app-container">
    <el-page-header
      content="修改采购"
      @back="goBack"
    />

    <el-form
      ref="purchaseRef"
      v-loading="loading"
      :model="form"
      label-width="120px"
      class="asset-form"
    >
      <el-row :gutter="20">
        <el-col
          v-for="item in formItems"
          :key="item.prop"
          :span="12"
        >
          <el-form-item
            :label="item.label"
            :prop="item.prop"
          >
            <el-date-picker
              v-if="item.type === 'date'"
              v-model="form[item.prop]"
              type="date"
              value-format="YYYY-MM-DD"
              :placeholder="`请选择${item.label}`"
              class="full-width"
            />
            <el-input
              v-else
              v-model="form[item.prop]"
              :placeholder="`请输入${item.label}`"
              clearable
            />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item
            label="备注"
            prop="remark"
          >
            <el-input
              v-model="form.remark"
              type="textarea"
              :rows="4"
              placeholder="请输入备注"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-divider content-position="center"> 采购明细 </el-divider>

      <el-row
        :gutter="10"
        class="mb8"
      >
        <el-col :span="1.5">
          <el-button
            type="primary"
            icon="Plus"
            @click="handleAddDetail"
          >
            添加
          </el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
            type="danger"
            icon="Delete"
            @click="handleDeleteDetail"
          >
            删除
          </el-button>
        </el-col>
      </el-row>

      <el-table
        :data="detailList"
        @selection-change="handleDetailSelectionChange"
      >
        <el-table-column
          type="selection"
          width="50"
          align="center"
        />
        <el-table-column
          label="序号"
          width="60"
        >
          <template #default="{ $index }">
            {{ $index + 1 }}
          </template>
        </el-table-column>
        <el-table-column
          v-for="item in detailItems"
          :key="item.prop"
          :label="item.label"
          :prop="item.prop"
          width="150"
        >
          <template #default="scope">
            <el-input
              v-model="scope.row[item.prop]"
              :placeholder="`请输入${item.label}`"
            />
          </template>
        </el-table-column>
      </el-table>
    </el-form>

    <div class="form-actions">
      <el-button
        type="primary"
        @click="submitForm"
      >
        保存
      </el-button>
      <el-button @click="goBack"> 返回 </el-button>
    </div>
  </div>
</template>

<script setup name="PurchaseUpdate">
  import { loadEditPurchase, updatePurchase } from '@/api/asset/purchase/purchase.js';

  const { proxy } = getCurrentInstance();
  const route = useRoute();
  const loading = ref(false);
  const form = ref({});
  const detailList = ref([]);
  const checkedDetails = ref([]);

  const formItems = [
    { label: '名称', prop: 'title' },
    { label: '采购单号', prop: 'purchaseNo' },
    { label: '采购申请人', prop: 'purchaseUser' },
    { label: '采购申请日期', prop: 'applyTime', type: 'date' },
    { label: '类别', prop: 'category' },
    { label: '申请部门', prop: 'applyDeptName' },
    { label: '合计金额', prop: 'totalAmount' },
    { label: '采购事项', prop: 'purchaseMatter' },
  ];

  const detailItems = [
    { label: '资产名称', prop: 'assetName' },
    { label: '规格型号', prop: 'specModel' },
    { label: '单位', prop: 'unit' },
    { label: '申购数量', prop: 'applyQuantity' },
    { label: '采购数量', prop: 'purchaseQuantity' },
    { label: '单价', prop: 'unitPrice' },
    { label: '小计', prop: 'subtotal' },
    { label: '供应商名称', prop: 'supplierName' },
  ];

  function loadDetail() {
    loading.value = true;
    loadEditPurchase(route.params.guid)
      .then((response) => {
        form.value = response.data || {};
        detailList.value = form.value.assetPurchaseDetailList || [];
      })
      .finally(() => {
        loading.value = false;
      });
  }

  function handleAddDetail() {
    detailList.value.push({});
  }

  function handleDeleteDetail() {
    if (!checkedDetails.value.length) {
      proxy.$modal.msgError('请先选择要删除的采购明细');
      return;
    }
    detailList.value = detailList.value.filter((item) => !checkedDetails.value.includes(item));
  }

  function handleDetailSelectionChange(selection) {
    checkedDetails.value = selection;
  }

  function submitForm() {
    form.value.assetPurchaseDetailList = detailList.value;
    updatePurchase(form.value).then(() => {
      proxy.$modal.msgSuccess('修改成功');
      goBack();
    });
  }

  function goBack() {
    proxy.$tab.closeOpenPage({
      path: '/asset/purchase',
    });
  }

  loadDetail();
</script>

<style scoped>
  .asset-form {
    margin-top: 24px;
  }

  .full-width {
    width: 100%;
  }

  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 20px;
  }
</style>
