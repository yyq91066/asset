<template>
  <div class="app-container">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>我的待办</span>
          <el-button
            type="primary"
            plain
            icon="Refresh"
            @click="getList"
          >
            刷新
          </el-button>
        </div>
      </template>

      <el-table
        v-loading="loading"
        :data="todoList"
        border
        stripe
      >
        <el-table-column
          label="业务单号"
          prop="businessNo"
          min-width="180"
          show-overflow-tooltip
        />

        <el-table-column
          label="业务类型"
          prop="businessType"
          width="180"
        >
          <template #default="{ row }">
            <el-tag
              v-if="row.businessType === 'ASSET_REQUISITION'"
              type="success"
            >
              资产申购
            </el-tag>
            <el-tag v-else>
              {{ row.businessType }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column
          label="当前节点"
          prop="taskName"
          width="160"
        />

        <el-table-column
          label="创建时间"
          prop="createTime"
          width="180"
        />

        <el-table-column
          label="操作"
          fixed="right"
          width="220"
          align="center"
        >
          <template #default="{ row }">
            <el-button
              type="primary"
              link
              icon="View"
              @click="handleView(row)"
            >
              查看
            </el-button>

            <el-button
              type="success"
              link
              icon="Check"
              @click="handleApprove(row)"
            >
              审批
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
  import { ref, getCurrentInstance, onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  import { listTodoTask } from '@/api/workflow/task';

  const { proxy } = getCurrentInstance();
  const router = useRouter();

  const loading = ref(false);
  const todoList = ref([]);

  /**
   * 查询我的待办列表
   */
  function getList() {
    loading.value = true;

    listTodoTask()
      .then((res) => {
        // 如果后端直接返回数组
        if (Array.isArray(res)) {
          todoList.value = res;
        }
        // 如果后端返回 AjaxResult，例如 { code: 200, data: [...] }
        else {
          todoList.value = res.data || [];
        }
      })
      .finally(() => {
        loading.value = false;
      });
  }

  /**
   * 查看业务详情
   */
  function handleView(row) {
    if (row.businessType === 'ASSET_REQUISITION') {
      router.push({
        path: `/asset/apply-view/${row.businessId}`,
        query: {
          from: 'todo',
        },
      });
    }
  }

  /**
   * 去审批页面
   */
  function handleApprove(row) {
    router.push({
      path: `/workflow/todo/approve/${row.taskId}`,
      query: {
        businessId: row.businessId,
        businessNo: row.businessNo,
        businessType: row.businessType,
        processInstanceId: row.processInstanceId,
        taskName: row.taskName,
      },
    });
  }
  onMounted(() => {
    getList();
  });
</script>

<style scoped>
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
</style>
