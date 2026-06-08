<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="82px">
      <el-form-item label="标题" prop="title">
        <el-input v-model="queryParams.title" placeholder="请输入标题" clearable @keyup.enter="handleQuery" />
      </el-form-item>
      <el-form-item label="领用单号" prop="receiveNo">
        <el-input v-model="queryParams.receiveNo" placeholder="请输入领用单号" clearable @keyup.enter="handleQuery" />
      </el-form-item>
      <el-form-item label="申请人" prop="userName">
        <el-input v-model="queryParams.userName" placeholder="请输入申请人" clearable @keyup.enter="handleQuery" />
      </el-form-item>
      <el-form-item label="申请日期" prop="receiveDate">
        <el-date-picker v-model="queryParams.receiveDate" type="date" value-format="YYYY-MM-DD" placeholder="请选择申请日期" clearable />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="Plus" @click="handleAdd" v-hasPermi="['asset:receive:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="Edit" :disabled="single" @click="handleUpdate" v-hasPermi="['asset:receive:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete" v-hasPermi="['asset:receive:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="Download" @click="handleExport" v-hasPermi="['asset:receive:export']">导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList" />
    </el-row>

    <el-table v-loading="loading" :data="receiveList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="序号" type="index" width="70" align="center" />
      <el-table-column label="标题" prop="title" min-width="180">
        <template #default="scope">
          <el-button link type="primary" @click="handleView(scope.row)">{{ scope.row.title }}</el-button>
        </template>
      </el-table-column>
      <el-table-column label="领用单号" prop="receiveNo" width="140" align="center" />
      <el-table-column label="申请人" prop="userName" width="120" align="center" />
      <el-table-column label="申请部门" prop="receiveDeptName" width="140" align="center" />
      <el-table-column label="申请日期" prop="receiveDate" width="120" align="center">
        <template #default="scope">{{ parseTime(scope.row.receiveDate, '{y}-{m}-{d}') }}</template>
      </el-table-column>
      <el-table-column label="类别" prop="category" width="130" align="center" />
      <el-table-column label="状态" prop="status" width="90" align="center">
        <template #default="scope">
          <el-tag :type="scope.row.status === 1 ? 'success' : 'info'">{{ scope.row.status === 1 ? '发布' : '暂存' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" prop="createTime" width="160" align="center">
        <template #default="scope">{{ parseTime(scope.row.createTime) }}</template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="210" fixed="right">
        <template #default="scope">
          <el-button link type="primary" icon="View" @click="handleView(scope.row)" v-hasPermi="['asset:receive:query']">详情</el-button>
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['asset:receive:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['asset:receive:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />
  </div>
</template>

<script setup name="ReceiveList">
import { delReceive, listReceive } from '@/api/asset/receive/receive.js'

const { proxy } = getCurrentInstance()
const receiveList = ref([])
const loading = ref(false)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)

const queryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  title: undefined,
  receiveNo: undefined,
  userName: undefined,
  receiveDate: undefined,
  status: undefined
})

function getList() {
  loading.value = true
  listReceive(queryParams).then((response) => {
    receiveList.value = response.rows || []
    total.value = response.total || 0
  }).catch((error) => {
    proxy.$modal.msgError(error?.msg || '获取资产领用列表失败')
  }).finally(() => {
    loading.value = false
  })
}

function handleQuery() {
  queryParams.pageNum = 1
  getList()
}

function resetQuery() {
  proxy.resetForm('queryRef')
  handleQuery()
}

function handleSelectionChange(selection) {
  ids.value = selection.map((item) => item.guid)
  single.value = selection.length !== 1
  multiple.value = !selection.length
}

function handleAdd() {
  proxy.$router.push({ path: '/asset/receive-create' })
}

function handleUpdate(row) {
  const guid = row.guid || ids.value[0]
  proxy.$router.push({ path: '/asset/receive-update/' + guid })
}

function handleView(row) {
  proxy.$router.push({ path: '/asset/receive-view/' + row.guid })
}

function handleDelete(row) {
  const guids = row.guid || ids.value
  proxy.$modal.confirm('是否确认删除资产领用编号为 "' + guids + '" 的数据项？')
    .then(() => delReceive(guids))
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {})
}

function handleExport() {
  proxy.download('asset/receive/export', { ...queryParams }, `receive_${new Date().getTime()}.xlsx`)
}

getList()
</script>
