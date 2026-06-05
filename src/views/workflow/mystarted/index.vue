<script setup>
  import { ref } from 'vue';
  import { listStartProcess } from '@/api/workflow/task.js';
  import { ElMessage } from 'element-plus';
  import { getProcessStatusText } from '@/utils/dictionaries/processStatus.js';
  const startProcessList = ref(null);
  const getList = async () => {
    const res = await listStartProcess();
    if (res.code === 200) {
      startProcessList.value = res.data;
      startProcessList.value.forEach((item) => {
        item.processStatus = getProcessStatusText(item.processStatus);
      });
    } else {
      ElMessage.error(res.msg);
    }
  };
  onMounted(() => {
    getList();
  });
</script>
<template>
  <el-card header="我发起的">
    <el-table :data="startProcessList">
      <el-table-column
        label="业务单号"
        prop="businessNo"
        width="180"
        show-overflow-tooltip
      />
      <el-table-column
        label="业务类型"
        prop="processDefinitionName"
        width="180"
        show-overflow-tooltip
      >
        <template #default="{ row }">
          <el-tag>
            {{ row.processDefinitionName }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="发起时间"
        prop="startTime"
        width="180"
        show-overflow-tooltip
      />
      <el-table-column
        label="流程状态"
        prop="processStatus"
        width="180"
        show-overflow-tooltip
      />
      <el-table-column
        label="当前环节"
        prop="currentTaskName"
        width="180"
        show-overflow-tooltip
      />
      <el-table-column
        label="当前处理人"
        prop="currentAssigneeName"
        width="180"
        show-overflow-tooltip
      />
      <el-table-column
        label="操作"
        width="180"
      />
    </el-table>
  </el-card>
</template>

<style scoped lang="scss"></style>
