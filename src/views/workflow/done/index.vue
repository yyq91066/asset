<script setup>
import {ref} from "vue";
import {listDoneTask} from "@/api/workflow/task.js";
import {getProcessStatusText} from '@/utils/dictionaries/processStatus'
import {getbusinessTypeText} from '@/utils/dictionaries/businessType.js'

const doneTaskList = ref([])
const businessType1 = ref()

const getList = () => {
  listDoneTask().then(res => {
    doneTaskList.value = res.data || []
    doneTaskList.value.map(item => {
      //将英文的业务类型转换成中文
      item.businessType = getbusinessTypeText(item.businessType)
      item.processStatus = getProcessStatusText(item.processStatus)
    })
  }).catch(
      error => {
        console.log(error)
      }
  )
}
onMounted(() => {
  getList()
})
</script>

<template>
  <el-card
      header="我的已办">
    <el-table :data="doneTaskList" border>

      <el-table-column
          label="业务单号"
          min-width="180"
          prop="businessNo"
          show-overflow-tooltip
      />

      <el-table-column
          label="业务类型"
          min-width="180"
          prop="businessType"
          show-overflow-tooltip
      >
        <template #default="{ row }">
          <el-tag>
            {{ row.businessType }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column
          label="开始时间"
          min-width="180"
          prop="startTime"
          show-overflow-tooltip
      />
      <el-table-column
          label="结束时间"
          min-width="180"
          prop="endTime"
          show-overflow-tooltip
      />
      <el-table-column
          label="流程状态"
          min-width="180"
          prop="processStatus"
          show-overflow-tooltip
      />
      <el-table-column
          label="任务名称"
          min-width="180"
          prop="taskName"
          show-overflow-tooltip
      />
    </el-table>
  </el-card>
</template>

<style lang="scss" scoped>

</style>