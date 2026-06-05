<template>
  <div class="app-container">
    <el-page-header
      content="新建资产卡片"
      @back="goBack"
    />

    <el-form
      ref="cardRef"
      :model="form"
      :rules="rules"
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
            <el-input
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

<script setup name="CardCreate">
  import { addCard, loadAddCard } from '@/api/asset/card.js';

  const { proxy } = getCurrentInstance();

  const form = ref(emptyForm());
  const rules = {
    assetCode: [{ required: true, message: '请输入资产编码', trigger: 'blur' }],
    assetName: [{ required: true, message: '请输入资产名称', trigger: 'blur' }],
  };

  const formItems = [
    { label: '资产编码', prop: 'assetCode' },
    { label: '资产名称', prop: 'assetName' },
    { label: '规格型号', prop: 'specModel' },
    { label: '单位', prop: 'unit' },
    { label: '资产类别ID', prop: 'categoryId' },
    { label: '资产类别名称', prop: 'categoryName' },
    { label: '使用部门ID', prop: 'useDeptId' },
    { label: '使用部门名称', prop: 'useDeptName' },
    { label: '负责人ID', prop: 'useUserId' },
    { label: '负责人名称', prop: 'useUserName' },
    { label: '存放地点', prop: 'storageLocation' },
    { label: '资产状态', prop: 'status' },
  ];

  function emptyForm() {
    return {
      guid: null,
      assetCode: null,
      assetName: null,
      specModel: null,
      unit: null,
      categoryId: null,
      categoryName: null,
      useDeptId: null,
      useDeptName: null,
      useUserId: null,
      useUserName: null,
      storageLocation: null,
      status: null,
      remark: null,
      delFlag: null,
    };
  }

  function submitForm() {
    proxy.$refs.cardRef.validate((valid) => {
      if (!valid) {
        return;
      }
      addCard(form.value).then(() => {
        proxy.$modal.msgSuccess('新增成功');
        goBack();
      });
    });
  }

  function goBack() {
    proxy.$tab.closeOpenPage({
      path: '/asset/card',
    });
  }

  loadAddCard();
</script>

<style scoped>
  .asset-form {
    margin-top: 24px;
  }

  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
  }
</style>
