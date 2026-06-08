<template>
  <div class="app-container">
    <el-page-header
      content="修改供应商"
      @back="goBack"
    />

    <el-form
      ref="providerRef"
      v-loading="loading"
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
            <div
              v-if="item.prop === 'address'"
              class="address-field"
            >
              <el-input
                v-model="form.address"
                placeholder="请输入地址或点击选址"
                clearable
              />
              <el-button
                type="primary"
                icon="Location"
                @click="locationOpen = true"
              >
                选址
              </el-button>
            </div>
            <el-input
              v-else-if="item.type !== 'select'"
              v-model="form[item.prop]"
              :placeholder="`请输入${item.label}`"
              clearable
            />
            <el-select
              v-else
              v-model="form[item.prop]"
              :placeholder="`请选择${item.label}`"
              clearable
              class="full-width"
            >
              <el-option
                label="A"
                value="A"
              />
              <el-option
                label="B"
                value="B"
              />
              <el-option
                label="C"
                value="C"
              />
            </el-select>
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

    <provider-location-picker
      v-model="locationOpen"
      v-model:address="form.address"
    />
  </div>
</template>

<script setup name="ProviderUpdate">
  import { loadEditProvider, updateProvider } from '@/api/asset/provider/provider';
  import ProviderLocationPicker from './components/ProviderLocationPicker.vue';

  const { proxy } = getCurrentInstance();
  const route = useRoute();
  const loading = ref(false);
  const form = ref({});
  const locationOpen = ref(false);
  const rules = {
    providerName: [{ required: true, message: '请输入供应商名称', trigger: 'blur' }],
    providerLevel: [{ required: true, message: '请选择供应商级别', trigger: 'change' }],
  };

  const formItems = [
    { label: '供应商名称', prop: 'providerName' },
    { label: '供应商级别', prop: 'providerLevel', type: 'select' },
    { label: '联系人', prop: 'contactName' },
    { label: '联系电话', prop: 'contactPhone' },
    { label: '地址', prop: 'address' },
    { label: '负责人', prop: 'principalName' },
  ];

  function loadDetail() {
    loading.value = true;
    loadEditProvider(route.params.guid)
      .then((response) => {
        form.value = response.data || {};
      })
      .finally(() => {
        loading.value = false;
      });
  }

  function submitForm() {
    proxy.$refs.providerRef.validate((valid) => {
      if (!valid) {
        return;
      }
      updateProvider(form.value).then(() => {
        proxy.$modal.msgSuccess('修改成功');
        goBack();
      });
    });
  }

  function goBack() {
    proxy.$tab.closeOpenPage({
      path: '/asset/provider',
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

  .address-field {
    display: flex;
    width: 100%;
    gap: 8px;
  }

  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
  }
</style>
