<template>
  <div class="app-container">
    <div class="actions">
      <el-button
        :loading="saving"
        @click="save('0')"
        >暂存</el-button
      ><el-button
        type="primary"
        :loading="saving"
        @click="save('1')"
        >提交</el-button
      ><el-button @click="back">返回</el-button>
    </div>
    <el-form
      ref="refForm"
      :model="form"
      :rules="rules"
      label-width="100px"
      ><h2>资产变更单</h2>
      <el-form-item
        label="标题"
        prop="title"
        ><el-input v-model="form.title" /></el-form-item
      ><el-row :gutter="12"
        ><el-col :span="8"
          ><el-form-item label="类别"><el-input v-model="form.category" /></el-form-item></el-col
        ><el-col :span="8"
          ><el-form-item label="申请单编号"
            ><el-input
              v-model="form.changeNo"
              disabled
              placeholder="提交时系统自动生成" /></el-form-item></el-col
        ><el-col :span="8"
          ><el-form-item label="申请人"><el-input v-model="form.userName" /></el-form-item></el-col
        ><el-col :span="8"
          ><el-form-item label="申请部门"><el-input v-model="form.applyDeptName" /></el-form-item></el-col
        ><el-col :span="8"
          ><el-form-item label="申请日期"
            ><el-date-picker
              v-model="form.applyTime"
              type="datetime"
              value-format="YYYY-MM-DD HH:mm:ss" /></el-form-item></el-col></el-row
      ><el-divider>资产变更明细</el-divider
      ><el-button
        type="primary"
        @click="addRow"
        >选择资产</el-button
      ><el-table
        :data="detailList"
        border
        class="mt8"
        ><el-table-column
          type="index"
          width="60" /><el-table-column label="资产编码"
          ><template #default="s"><el-input v-model="s.row.assetCode" /></template></el-table-column
        ><el-table-column label="资产名称"
          ><template #default="s"><el-input v-model="s.row.assetName" /></template></el-table-column
        ><el-table-column label="资产类别"
          ><template #default="s"><el-input v-model="s.row.assetCategory" /></template></el-table-column
        ><el-table-column label="规格型号"
          ><template #default="s"><el-input v-model="s.row.specModel" /></template></el-table-column
        ><el-table-column label="资产使用部门"
          ><template #default="s"><el-input v-model="s.row.useDeptName" /></template></el-table-column
        ><el-table-column label="责任人"
          ><template #default="s"><el-input v-model="s.row.ownerName" /></template></el-table-column
        ><el-table-column label="存放地点"
          ><template #default="s"><el-input v-model="s.row.location" /></template></el-table-column
        ><el-table-column
          label="操作"
          width="70"
          ><template #default="{ $index }"
            ><el-button
              link
              type="danger"
              icon="CircleClose"
              @click="detailList.splice($index, 1)" /></template></el-table-column></el-table
      ><el-form-item
        label="申请事由"
        class="mt8"
        ><el-input
          v-model="form.changeReason"
          type="textarea"
          :rows="4" /></el-form-item
      ><el-form-item label="附件"><file-upload v-model="form.attachment" /></el-form-item
    ></el-form>
  </div>
</template>
<script setup name="ChangeCreate">
  import { addChange } from '@/api/asset/change/change.js';
  const { proxy } = getCurrentInstance();
  const saving = ref(false);
  const form = ref(emptyForm());
  const detailList = ref([emptyRow()]);
  const rules = { title: [{ required: true, message: '标题不能为空', trigger: 'blur' }] };
  function now() {
    const d = new Date(),
      p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:00`;
  }
  function emptyForm() {
    return {
      title: '',
      category: '蓝悦集团/资产变更单模板',
      changeNo: '',
      userName: '',
      applyDeptName: '',
      applyTime: now(),
      status: '0',
      changeReason: '',
      attachment: '',
    };
  }
  function emptyRow() {
    return {};
  }
  function addRow() {
    detailList.value.push(emptyRow());
  }
  function save(status) {
    proxy.$refs.refForm.validate((v) => {
      if (!v) return;
      saving.value = true;
      form.value.status = status;
      form.value.assetChangeDetailList = detailList.value;
      addChange(form.value)
        .then(() => {
          proxy.$modal.msgSuccess('保存成功');
          back();
        })
        .finally(() => (saving.value = false));
    });
  }
  function back() {
    proxy.$tab.closeOpenPage({ path: '/asset/change' });
  }
</script>
<style scoped>
  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-bottom: 16px;
  }
  h2 {
    text-align: center;
  }
  .mt8 {
    margin-top: 8px;
  }
</style>
