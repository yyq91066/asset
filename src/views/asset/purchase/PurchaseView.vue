<template>
  <el-drawer
    title="采购模块详情"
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
            <label class="info-label">名称：</label>
            <span class="info-value plaintext"> {{ info.title }} </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">创建人标识：</label>
            <span class="info-value plaintext">
              {{ info.userGuid }}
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
            <label class="info-label">文档状态：</label>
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
            <label class="info-label">采购单号：</label>
            <span class="info-value plaintext">
              {{ info.purchaseNo }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">采购申请人：</label>
            <span class="info-value plaintext">
              {{ info.purchaseUser }}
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
            <label class="info-label">采购申请人id：</label>
            <span class="info-value plaintext">
              {{ info.purchaseUserId }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">采购申请日期：</label>
            <span class="info-value plaintext">
              {{ parseTime(info.applyTime, '{y}-{m}-{d}') }}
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
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">类别：</label>
            <span class="info-value plaintext">
              {{ info.category }}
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
            <label class="info-label">申请部门：</label>
            <span class="info-value plaintext">
              {{ info.applyDeptName }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">申请部门id：</label>
            <span class="info-value plaintext">
              {{ info.applyDeptId }}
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
            <label class="info-label">合计金额：</label>
            <span class="info-value plaintext">
              {{ info.totalAmount }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">附件：</label>
            <span class="info-value plaintext">
              {{ info.attachment }}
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
            <label class="info-label">采购事项：</label>
            <span class="info-value plaintext">
              {{ info.purchaseMatter }}
            </span>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="info-item">
            <label class="info-label">流程实例id：</label>
            <span class="info-value plaintext">
              {{ info.processInstanceId }}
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
            <label class="info-label">审批通过时间：</label>
            <span class="info-value plaintext">
              {{ parseTime(info.approvedTime, '{y}-{m}-{d}') }}
            </span>
          </div>
        </el-col>
      </el-row>
    </div>
  </el-drawer>
</template>

<script setup name="PurchaseView">
  import { loadViewPurchase } from '@/api/asset/purchase/purchase.js';

  const route = useRoute();

  const visible = ref(false);
  const loading = ref(false);
  const info = reactive({});

  const open = async (guid) => {
    visible.value = true;
    loading.value = true;
    try {
      const res = await loadViewPurchase(guid);
      Object.assign(info, res.data || {});
    } catch (error) {
      console.error('获取采购模块信息失败:', error);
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
