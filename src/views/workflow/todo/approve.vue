<template>
  <div class="app-container todo-approve">
    <div class="detail-toolbar">
      <div>
        <div class="page-title">待办审批</div>
        <div class="page-subtitle">{{ task.businessNo || '-' }}</div>
      </div>
      <div class="page-actions">
        <el-button
          icon="Back"
          @click="goBack"
          >返回</el-button
        >
        <el-button
          v-if="task.businessType === 'ASSET_REQUISITION' && task.businessId"
          type="primary"
          plain
          icon="View"
          @click="openBusinessDetail"
        >
          查看业务单
        </el-button>
      </div>
    </div>

    <el-skeleton
      :loading="loading"
      animated
      :rows="6"
    >
      <el-empty
        v-if="!task.taskId"
        description="未找到待办任务"
      />

      <template v-else>
        <el-descriptions
          title="任务信息"
          :column="2"
          border
        >
          <el-descriptions-item label="业务单号">{{ showValue(task.businessNo) }}</el-descriptions-item>
          <el-descriptions-item label="业务类型">{{ businessTypeText(task.businessType) }}</el-descriptions-item>
          <el-descriptions-item label="当前节点">{{ showValue(task.taskName) }}</el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ parseTime(task.createTime) || '-' }}</el-descriptions-item>
          <el-descriptions-item label="任务ID">{{ showValue(task.taskId) }}</el-descriptions-item>
          <el-descriptions-item label="流程实例ID">{{ showValue(task.processInstanceId) }}</el-descriptions-item>
        </el-descriptions>

        <div class="section-title">审批意见</div>
        <el-input
          v-model="comment"
          type="textarea"
          :rows="5"
          maxlength="500"
          show-word-limit
          placeholder="请输入审批意见"
        />

        <div class="approve-actions">
          <el-button
            type="success"
            icon="Check"
            :loading="submitting"
            @click="submitApprove"
          >
            同意
          </el-button>
          <el-button
            type="danger"
            icon="Close"
            :loading="submitting"
            @click="submitReject"
          >
            拒绝
          </el-button>
        </div>
      </template>
    </el-skeleton>
  </div>
</template>

<script setup name="TodoApprove">
  import { getCurrentInstance, onMounted, ref } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import { approveTask, listTodoTask, rejectTask } from '@/api/workflow/task';
  import { parseTime } from '@/utils/ruoyi';

  const { proxy } = getCurrentInstance();
  const route = useRoute();
  const router = useRouter();

  const loading = ref(false);
  const submitting = ref(false);
  const task = ref({});
  const comment = ref('');

  function getDetail() {
    const taskId = route.params.taskId;
    loading.value = true;

    listTodoTask()
      .then((res) => {
        const list = Array.isArray(res) ? res : res.data || [];
        task.value = list.find((item) => item.taskId === taskId) || {
          taskId,
          businessId: route.query.businessId,
          businessNo: route.query.businessNo,
          businessType: route.query.businessType,
          processInstanceId: route.query.processInstanceId,
          taskName: route.query.taskName,
        };
      })
      .finally(() => {
        loading.value = false;
      });
  }

  function submitApprove() {
    proxy.$modal
      .confirm('确认审批通过该待办任务吗？')
      .then(() => {
        submitting.value = true;
        return approveTask(route.params.taskId, { comment: comment.value });
      })
      .then(() => {
        proxy.$modal.msgSuccess('审批通过');
        goBack();
      })
      .finally(() => {
        submitting.value = false;
      });
  }

  function submitReject() {
    if (!comment.value) {
      proxy.$modal.msgWarning('请输入拒绝原因');
      return;
    }

    proxy.$modal
      .confirm('确认拒绝该待办任务吗？')
      .then(() => {
        submitting.value = true;
        return rejectTask(route.params.taskId, { comment: comment.value });
      })
      .then(() => {
        proxy.$modal.msgSuccess('已拒绝');
        goBack();
      })
      .finally(() => {
        submitting.value = false;
      });
  }

  function openBusinessDetail() {
    router.push({
      path: `/asset/apply-view/${task.value.businessId}`,
      query: {
        from: 'todo',
      },
    });
  }

  function goBack() {
    if (proxy.$tab) {
      proxy.$tab.closeOpenPage({
        path: '/workflow/todo',
        query: { t: Date.now() },
      });
      return;
    }

    router.push('/workflow/todo');
  }

  function showValue(value) {
    return value === null || value === undefined || value === '' ? '-' : value;
  }

  function businessTypeText(value) {
    return value === 'ASSET_REQUISITION' ? '资产申购' : showValue(value);
  }

  onMounted(() => {
    getDetail();
  });
</script>

<style scoped>
  .todo-approve {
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

  .page-actions {
    display: flex;
    gap: 8px;
  }

  .section-title {
    margin: 20px 0 12px;
    color: #303133;
    font-size: 16px;
    font-weight: 600;
  }

  .approve-actions {
    margin-top: 16px;
    text-align: right;
  }
</style>
