<template>
  <el-drawer
    title="供应商详情"
    v-model="visible"
    direction="rtl"
    size="60%"
    append-to-body
    :before-close="handleClose"
    class="detail-drawer"
  >
    <div
      v-loading="loading"
      class="drawer-content"
    >
      <h4 class="section-header">基本信息</h4>
      <el-row
        :gutter="20"
        class="mb8"
      >
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">供应商名称：</label>
            <span class="info-value plaintext">
              {{ info.providerName }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">供应商级别：</label>
            <span class="info-value plaintext">
              {{ info.providerLevel }}
            </span>
          </div>
        </el-col>
      </el-row>
      <el-row
        :gutter="20"
        class="mb8"
      >
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">创建人姓名：</label>
            <span class="info-value plaintext">
              {{ info.userName }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">创建时间：</label>
            <span class="info-value plaintext">
              {{ parseTime(info.createTime, '{y}-{m}-{d}') }}
            </span>
          </div>
        </el-col>
      </el-row>
      <el-row
        :gutter="20"
        class="mb8"
      >
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">联系人名称：</label>
            <span class="info-value plaintext">
              {{ info.contactName }}
            </span>
          </div>
        </el-col>
      </el-row>
      <el-row
        :gutter="20"
        class="mb8"
      >
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">联系电话：</label>
            <span class="info-value plaintext">
              {{ info.contactPhone }}
            </span>
          </div>
        </el-col>
      </el-row>
      <el-row
        :gutter="20"
        class="mb8"
      >
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">地址：</label>
            <span class="info-value plaintext">
              {{ info.address }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">备注：</label>
            <span class="info-value plaintext">
              {{ info.remark }}
            </span>
          </div>
        </el-col>
      </el-row>
      <el-row
        :gutter="20"
        class="mb8"
      >
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">负责人：</label>
            <span class="info-value plaintext">
              {{ info.principalName }}
            </span>
          </div>
        </el-col>
      </el-row>
    </div>
  </el-drawer>
</template>

<script setup name="ProviderView">
  import { loadViewProvider } from '@/api/asset/provider/provider';

  const route = useRoute();

  const visible = ref(false);
  const loading = ref(false);
  const info = reactive({});

  const open = async (guid) => {
    visible.value = true;
    loading.value = true;
    try {
      const res = await loadViewProvider(guid);
      Object.assign(info, res.data || {});
    } catch (error) {
      console.error('获取供应商信息失败:', error);
    } finally {
      loading.value = false;
    }
  };

  function handleClose() {
    visible.value = false;
    Object.keys(info).forEach((key) => delete info[key]);
  }

  defineExpose({ open });

  if (route.params.guid) {
    open(route.params.guid);
  }
</script>
