<template>
  <div class="app-container provider-detail">
    <div class="detail-toolbar">
      <div>
        <div class="page-title">供应商详情</div>
        <div class="page-subtitle">{{ showValue(form.providerName) }}</div>
      </div>
      <div class="page-actions">
        <el-button
          icon="Back"
          @click="closePage"
        >
          返回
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
        <el-descriptions-item label="供应商名称">{{ showValue(form.providerName) }}</el-descriptions-item>
        <el-descriptions-item label="供应商级别">{{ showValue(form.providerLevel) }}</el-descriptions-item>
        <el-descriptions-item label="联系人">{{ showValue(form.contactName) }}</el-descriptions-item>
        <el-descriptions-item label="联系电话">{{ showValue(form.contactPhone) }}</el-descriptions-item>
        <el-descriptions-item label="负责人">{{ showValue(form.principalName) }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ statusText(form.status) }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{ showValue(form.userName) }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ parseTime(form.createTime, '{y}-{m}-{d} {h}:{i}') || '-' }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ parseTime(form.updateTime, '{y}-{m}-{d} {h}:{i}') || '-' }}</el-descriptions-item>
        <el-descriptions-item
          label="地址"
          :span="2"
        >
          {{ showValue(form.address) }}
        </el-descriptions-item>
        <el-descriptions-item
          label="备注"
          :span="2"
        >
          {{ showValue(form.remark) }}
        </el-descriptions-item>
      </el-descriptions>
    </el-skeleton>
  </div>
</template>

<script setup name="ProviderView">
  import { loadViewProvider } from '@/api/asset/provider/provider';
  import { parseTime } from '@/utils/ruoyi';

  const { proxy } = getCurrentInstance();
  const route = useRoute();

  const loading = ref(false);
  const form = ref({});

  function getDetail() {
    loading.value = true;
    loadViewProvider(route.params.guid)
      .then((response) => {
        form.value = response.data || {};
      })
      .finally(() => {
        loading.value = false;
      });
  }

  function closePage() {
    proxy.$tab.closeOpenPage({
      path: '/asset/provider',
      query: {
        t: Date.now(),
        pageNum: route.query.pageNum,
      },
    });
  }

  function showValue(value) {
    return value === null || value === undefined || value === '' ? '-' : value;
  }

  function statusText(value) {
    const statusMap = {
      0: '禁用',
      1: '正常',
    };
    return statusMap[value] || showValue(value);
  }

  getDetail();
</script>

<style scoped>
  .provider-detail {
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
</style>
