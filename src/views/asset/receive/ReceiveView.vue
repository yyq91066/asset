<template>
  <div class="app-container receive-page">
    <div class="page-actions">
      <el-button type="primary" @click="handleUpdate" v-hasPermi="['asset:receive:edit']">修改</el-button>
      <el-button type="danger" @click="handleDelete" v-hasPermi="['asset:receive:remove']">删除</el-button>
      <el-button @click="goBack">返回</el-button>
    </div>

    <div v-loading="loading" class="sheet-form">
      <h2 class="sheet-title">资产领用单</h2>

      <div class="sheet-grid basic-grid">
        <div class="sheet-label">标题</div>
        <div class="sheet-value span-5">{{ info.title }}</div>
        <div class="sheet-label">类别</div>
        <div class="sheet-value">{{ info.category }}</div>
        <div class="sheet-label">申请单编号</div>
        <div class="sheet-value">{{ info.receiveNo }}</div>
        <div class="sheet-label">申请人</div>
        <div class="sheet-value">{{ info.userName }}</div>
        <div class="sheet-label">申请部门</div>
        <div class="sheet-value">{{ info.receiveDeptName }}</div>
        <div class="sheet-label">申请日期</div>
        <div class="sheet-value">{{ parseTime(info.receiveDate, '{y}-{m}-{d}') }}</div>
      </div>

      <div class="asset-pick-row">
        <span class="asset-pick-label">资产领用明细</span>
      </div>

      <el-table :data="detailList" border class="sheet-table">
        <el-table-column label="序号" type="index" width="70" align="center" />
        <el-table-column label="资产编码" prop="assetCode" min-width="150" />
        <el-table-column label="资产名称" prop="assetName" min-width="180" />
        <el-table-column label="资产类别" prop="categoryName" min-width="150" />
        <el-table-column label="规格型号" prop="specModel" min-width="150" />
        <el-table-column label="原值" prop="originalValue" width="130" align="right" />
        <el-table-column label="领用日期" prop="receiveDate" width="130" align="center">
          <template #default="scope">{{ parseTime(scope.row.receiveDate, '{y}-{m}-{d}') }}</template>
        </el-table-column>
        <el-table-column label="资产使用部门" prop="useDeptName" min-width="160" />
        <el-table-column label="责任人" prop="responsibleName" min-width="140" />
        <el-table-column label="存放地点" prop="storageLocation" min-width="160" />
      </el-table>

      <div class="sheet-grid extra-grid">
        <div class="sheet-label">申请事由</div>
        <div class="sheet-value textarea-value span-5">{{ info.receiveReason }}</div>
        <div class="sheet-label">附件</div>
        <div class="sheet-value span-5">{{ info.attachment }}</div>
      </div>
    </div>
  </div>
</template>

<script setup name="ReceiveView">
import { delReceive, loadViewReceive } from '@/api/asset/receive/receive.js'

const { proxy } = getCurrentInstance()
const route = useRoute()
const loading = ref(false)
const info = ref({})
const detailList = ref([])

function loadDetail() {
  loading.value = true
  loadViewReceive(route.params.guid).then((response) => {
    info.value = response.data || {}
    detailList.value = info.value.assetReceiveDetailList || []
  }).catch((error) => {
    proxy.$modal.msgError(error?.msg || '加载资产领用详情失败')
  }).finally(() => {
    loading.value = false
  })
}

function handleUpdate() {
  proxy.$router.push({ path: '/asset/receive-update/' + route.params.guid })
}

function handleDelete() {
  proxy.$modal.confirm('是否确认删除当前资产领用单？')
    .then(() => delReceive(route.params.guid))
    .then(() => {
      proxy.$modal.msgSuccess('删除成功')
      goBack()
    })
    .catch(() => {})
}

function goBack() {
  proxy.$tab.closeOpenPage({ path: '/asset/receive' })
}

loadDetail()
</script>

<style scoped>
.receive-page { background: #fff; }
.page-actions { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 18px; }
.sheet-title { text-align: center; margin: 8px 0 32px; font-size: 22px; font-weight: 700; }
.sheet-form { color: #303133; }
.sheet-grid { display: grid; grid-template-columns: 150px 1fr 150px 1fr 150px 1fr; border-top: 1px solid #dcdfe6; border-left: 1px solid #dcdfe6; }
.sheet-label, .sheet-value { min-height: 42px; border-right: 1px solid #dcdfe6; border-bottom: 1px solid #dcdfe6; display: flex; align-items: center; padding: 0 10px; }
.sheet-label { background: #f5f7fa; font-weight: 600; }
.span-5 { grid-column: span 5; }
.asset-pick-row { display: flex; align-items: center; border: 1px solid #dcdfe6; border-top: 0; padding: 8px 10px; }
.asset-pick-label { width: 120px; font-weight: 600; }
.sheet-table { width: 100%; }
.extra-grid { margin-top: 12px; }
.textarea-value { min-height: 86px; align-items: flex-start; padding-top: 12px; white-space: pre-wrap; }
</style>
