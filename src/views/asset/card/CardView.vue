<template>
  <el-drawer
    title="资产卡片详情"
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
            <label class="info-label">资产编码：</label>
            <span class="info-value plaintext">
              {{ info.assetCode }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">资产名称：</label>
            <span class="info-value plaintext">
              {{ info.assetName }}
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
            <label class="info-label">规格型号：</label>
            <span class="info-value plaintext">
              {{ info.specModel }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">单位：</label>
            <span class="info-value plaintext">
              {{ info.unit }}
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
            <label class="info-label">资产类别id：</label>
            <span class="info-value plaintext">
              {{ info.categoryId }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">资产类别名称：</label>
            <span class="info-value plaintext">
              {{ info.categoryName }}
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
            <label class="info-label">使用部门id：</label>
            <span class="info-value plaintext">
              {{ info.useDeptId }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">使用部门名称：</label>
            <span class="info-value plaintext">
              {{ info.useDeptName }}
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
            <label class="info-label">负责人/使用人id：</label>
            <span class="info-value plaintext">
              {{ info.useUserId }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">负责人/使用人名称：</label>
            <span class="info-value plaintext">
              {{ info.useUserName }}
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
            <label class="info-label">存放地点：</label>
            <span class="info-value plaintext">
              {{ info.storageLocation }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">资产状态：</label>
            <span class="info-value plaintext">
              {{ info.status }}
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
            <label class="info-label">备注：</label>
            <span class="info-value plaintext">
              {{ info.remark }}
            </span>
          </div>
        </el-col>
      </el-row>
    </div>
  </el-drawer>
</template>

<script setup name="CardView">
  import { loadViewCard } from '@/api/asset/card.js';

  const route = useRoute();

  const visible = ref(false);
  const loading = ref(false);
  const info = reactive({});

  const open = async (guid) => {
    visible.value = true;
    loading.value = true;
    try {
      const res = await loadViewCard(guid);
      Object.assign(info, res.data || {});
    } catch (error) {
      console.error('获取资产卡片信息失败:', error);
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
