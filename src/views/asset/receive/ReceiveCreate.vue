<template>
  <div class="app-container receive-page">
    <div class="page-actions">
      <el-button
        :loading="saving"
        @click="submitForm(0)"
        >暂存</el-button
      >
      <el-button
        type="primary"
        :loading="saving"
        @click="submitForm(1)"
        >提交</el-button
      >
      <el-button @click="goBack">返回</el-button>
    </div>

    <el-form
      ref="receiveRef"
      :model="form"
      :rules="rules"
      class="sheet-form"
    >
      <h2 class="sheet-title">资产领用单</h2>

      <div class="sheet-grid basic-grid">
        <div class="sheet-label required">标题</div>
        <div class="sheet-field span-5">
          <el-form-item prop="title">
            <el-input
              v-model="form.title"
              placeholder="请输入标题"
            />
          </el-form-item>
        </div>

        <div class="sheet-label">类别</div>
        <div class="sheet-value">{{ form.category }}</div>
        <div class="sheet-label">申请单编号</div>
        <div class="sheet-value muted">{{ form.receiveNo || '（提交时系统自动生成）' }}</div>

        <div class="sheet-label">申请人</div>
        <div class="sheet-field">
          <!--          <el-input v-model="form.userName" placeholder="请输入申请人" />-->
          {{ form.userName || '（提交时系统自动生成）' }}
        </div>
        <div class="sheet-label">申请部门</div>
        <div class="sheet-field">
          {{ form.receiveDeptName || '（提交时系统自动生成）' }}
        </div>
        <div class="sheet-label">申请日期</div>
        <div class="sheet-field">
          <el-date-picker
            v-model="form.receiveDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="请选择申请日期"
            class="full-width"
            readonly
          />
        </div>
      </div>

      <div class="asset-pick-row">
        <span class="asset-pick-label">选择资产</span>
        <el-button
          type="primary"
          @click="handleChooseAsset"
          >选择</el-button
        >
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
          label="资产编码"
          prop="assetCode"
          min-width="150"
        >
          <template #default="scope"
            ><el-input
              v-model="scope.row.assetCode"
              placeholder="资产编码"
          /></template>
        </el-table-column>
        <el-table-column
          label="资产名称"
          prop="assetName"
          min-width="180"
        >
          <template #default="scope"
            ><el-input
              v-model="scope.row.assetName"
              placeholder="资产名称"
          /></template>
        </el-table-column>
        <el-table-column
          label="资产类别"
          prop="categoryName"
          min-width="150"
        >
          <template #default="scope"
            ><el-input
              v-model="scope.row.categoryName"
              placeholder="资产类别"
          /></template>
        </el-table-column>
        <el-table-column
          label="规格型号"
          prop="specModel"
          min-width="150"
        >
          <template #default="scope"
            ><el-input
              v-model="scope.row.specModel"
              placeholder="规格型号"
          /></template>
        </el-table-column>
        <el-table-column
          label="原值"
          prop="originalValue"
          width="130"
        >
          <template #default="scope"
            ><el-input-number
              v-model="scope.row.originalValue"
              :min="0"
              :precision="2"
              :controls="false"
          /></template>
        </el-table-column>
        <el-table-column
          label="领用日期"
          prop="receiveDate"
          width="170"
        >
          <template #default="scope"
            ><el-date-picker
              v-model="scope.row.receiveDate"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="领用日期"
              class="table-date"
          /></template>
        </el-table-column>
        <el-table-column
          label="资产使用部门"
          prop="useDeptName"
          min-width="160"
        >
          <template #default="scope"
            ><el-input
              v-model="scope.row.useDeptName"
              placeholder="使用部门"
          /></template>
        </el-table-column>
        <el-table-column
          label="责任人"
          prop="responsibleName"
          min-width="140"
        >
          <template #default="scope"
            ><el-input
              v-model="scope.row.responsibleName"
              placeholder="责任人"
          /></template>
        </el-table-column>
        <el-table-column
          label="存放地点"
          prop="storageLocation"
          min-width="160"
        >
          <template #default="scope"
            ><el-input
              v-model="scope.row.storageLocation"
              placeholder="存放地点"
          /></template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="80"
          align="center"
          fixed="right"
        >
          <template #default="{ $index }">
            <el-button
              link
              type="danger"
              icon="CircleClose"
              @click="handleDeleteDetail($index)"
            />
          </template>
        </el-table-column>
      </el-table>

      <div class="batch-actions">
        <el-button
          type="primary"
          @click="batchSet('useDeptName', '资产使用部门')"
          >批量使用部门</el-button
        >
        <el-button
          type="primary"
          @click="batchSet('responsibleName', '责任人')"
          >批量责任人</el-button
        >
        <el-button
          type="primary"
          @click="batchSet('storageLocation', '存放地点')"
          >批量存放地点</el-button
        >
      </div>

      <div class="sheet-grid extra-grid">
        <div class="sheet-label">申请事由</div>
        <div class="sheet-field span-5">
          <el-form-item prop="receiveReason">
            <el-input
              v-model="form.receiveReason"
              type="textarea"
              :rows="4"
              placeholder="请输入申请事由"
            />
          </el-form-item>
        </div>
        <div class="sheet-label">附件</div>
        <div class="sheet-field span-5">
          <file-upload v-model="form.attachment" />
        </div>
      </div>
    </el-form>
  </div>
</template>

<script setup name="ReceiveCreate">
  import { addReceive, loadAddReceive } from '@/api/asset/receive/receive.js';

  const { proxy } = getCurrentInstance();
  const saving = ref(false);
  const form = ref(emptyForm());
  const detailList = ref([]);

  const rules = {
    title: [{ required: true, message: '标题不能为空', trigger: 'blur' }],
  };

  function today() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  }

  function emptyForm() {
    return {
      guid: null,
      title: '',
      category: '蓝悦集团/资产领用单模板',
      receiveNo: '',
      userName: '',
      receiveDeptName: '',
      receiveDate: today(),
      status: 0,
      receiveReason: '',
      attachment: '',
    };
  }

  function handleChooseAsset() {
    detailList.value.push({ receiveDate: form.value.receiveDate, status: 0 });
  }

  function handleDeleteDetail(index) {
    detailList.value.splice(index, 1);
  }

  function batchSet(field, label) {
    if (!detailList.value.length) {
      proxy.$modal.msgError('请先选择资产');
      return;
    }
    proxy
      .$prompt(`请输入${label}`, '批量设置', { confirmButtonText: '确定', cancelButtonText: '取消' })
      .then(({ value }) => {
        detailList.value.forEach((item) => {
          item[field] = value;
        });
      })
      .catch(() => {});
  }

  function submitForm(status) {
    proxy.$refs.receiveRef.validate((valid) => {
      if (!valid) return;
      saving.value = true;
      form.value.status = status;
      form.value.assetReceiveDetailList = detailList.value;
      addReceive(form.value)
        .then(() => {
          proxy.$modal.msgSuccess(status === 1 ? '提交成功' : '暂存成功');
          goBack();
        })
        .catch((error) => {
          proxy.$modal.msgError(error?.msg || '保存资产领用失败');
        })
        .finally(() => {
          saving.value = false;
        });
    });
  }

  function goBack() {
    proxy.$tab.closeOpenPage({ path: '/asset/receive' });
  }

  loadAddReceive().catch(() => {});
</script>

<style scoped>
  .receive-page {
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
    width: 150px;
  }
  .batch-actions {
    display: flex;
    justify-content: flex-end;
    gap: 4px;
    padding: 8px 0 12px;
  }
  .extra-grid {
    margin-top: 0;
  }
</style>
