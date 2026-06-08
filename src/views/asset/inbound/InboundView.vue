<template>
  <div class="app-container inbound-page" v-loading="loading">
    <div class="page-actions">
      <el-button type="primary" @click="handleEdit" v-hasPermi="['asset:inbound:edit']">编辑</el-button>
      <el-button type="danger" @click="handleDelete" v-hasPermi="['asset:inbound:remove']">删除</el-button>
      <el-button @click="goBack">返回</el-button>
    </div>
    <h2 class="sheet-title">入库单</h2>
    <div class="sheet-grid">
      <div class="sheet-label">标题</div><div class="sheet-value span-5">{{ form.title }}</div>
      <div class="sheet-label">类别</div><div class="sheet-value">{{ form.category }}</div>
      <div class="sheet-label">申请单编号</div><div class="sheet-value">{{ form.inboundNo }}</div>
      <div class="sheet-label">申请人</div><div class="sheet-value">{{ form.userName }}</div>
      <div class="sheet-label">申请日期</div><div class="sheet-value">{{ parseTime(form.applyTime, '{y}-{m}-{d} {h}:{i}') }}</div>
    </div>

    <div class="section-bar center">采购单明细</div>
    <el-table :data="purchaseList" border class="sheet-table">
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column label="申请单编号" prop="purchaseNo" min-width="130" />
      <el-table-column label="资产名称" prop="assetName" min-width="140" />
      <el-table-column label="规格型号" prop="specModel" min-width="120" />
      <el-table-column label="单位" prop="unit" width="90" />
      <el-table-column label="单价" prop="unitPrice" width="110" align="right" />
      <el-table-column label="采购数量" prop="purchaseQuantity" width="120" align="right" />
      <el-table-column label="已到数量" prop="arrivedQuantity" width="120" align="right" />
      <el-table-column label="采购人" prop="purchaserName" min-width="120" />
      <el-table-column label="供应商" prop="supplierName" min-width="140" />
      <el-table-column label="采购日期" prop="purchaseTime" width="145"><template #default="s">{{ parseTime(s.row.purchaseTime, '{y}-{m}-{d}') }}</template></el-table-column>
    </el-table>

    <div class="warning-text">温馨提示：当是否生成资产卡片和资产卡片是否按到货数量拆分为“是”时，到货数量一次不要超过100，影响拆分性能。</div>
    <div class="section-bar center">入库资产清单</div>
    <el-table :data="detailList" border class="sheet-table">
      <el-table-column label="序号" type="index" width="60" align="center" />
      <el-table-column label="申请单编号" prop="purchaseNo" min-width="130" />
      <el-table-column label="资产名称" prop="assetName" min-width="140" />
      <el-table-column label="采购数量" prop="purchaseQuantity" width="120" align="right" />
      <el-table-column label="已到数量" prop="arrivedQuantity" width="120" align="right" />
      <el-table-column label="资产类别" prop="assetCategory" min-width="130" />
      <el-table-column label="资产序列号" prop="assetSerialNo" min-width="140" />
      <el-table-column label="资产编码" prop="assetCode" min-width="130" />
      <el-table-column label="组织机构代码" prop="orgCode" min-width="140" />
      <el-table-column label="到货数量" prop="arrivalQuantity" width="120" align="right" />
    </el-table>

    <div class="sheet-grid extra-grid">
      <div class="sheet-label">附件</div><div class="sheet-value span-5">{{ form.attachment }}</div>
      <div class="sheet-label">是否生成资产卡片</div><div class="sheet-value">{{ form.generateAssetCard === '1' ? '是' : '否' }}</div>
      <div class="sheet-label">资产卡片是否按到货数量拆分</div><div class="sheet-value span-3">{{ form.splitByArrivalQuantity === '1' ? '是' : '否' }}</div>
    </div>
  </div>
</template>

<script setup name="InboundView">
import { delInbound, loadViewInbound } from '@/api/asset/inbound/inbound.js'

const { proxy } = getCurrentInstance()
const route = useRoute()
const loading = ref(false)
const form = ref({})
const purchaseList = ref([])
const detailList = ref([])

function loadDetail() {
  loading.value = true
  loadViewInbound(route.params.guid).then((response) => {
    form.value = response.data || {}
    purchaseList.value = form.value.assetInboundPurchaseList || []
    detailList.value = form.value.assetInboundDetailList || []
  }).catch((error) => proxy.$modal.msgError(error?.msg || '加载资产入库详情失败')).finally(() => { loading.value = false })
}
function handleEdit() { proxy.$router.push({ path: '/asset/inbound-update/' + route.params.guid }) }
function handleDelete() { proxy.$modal.confirm('是否确认删除当前资产入库单？').then(() => delInbound(route.params.guid)).then(() => { proxy.$modal.msgSuccess('删除成功'); goBack() }).catch(() => {}) }
function goBack() { proxy.$tab.closeOpenPage({ path: '/asset/inbound' }) }
loadDetail()
</script>

<style scoped>
.inbound-page { background: #fff; }
.page-actions { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 18px; }
.sheet-title { text-align: center; margin: 8px 0 32px; font-size: 22px; font-weight: 700; }
.sheet-grid { display: grid; grid-template-columns: 150px 1fr 150px 1fr 150px 1fr; border-top: 1px solid #dcdfe6; border-left: 1px solid #dcdfe6; }
.sheet-label, .sheet-value { min-height: 42px; border-right: 1px solid #dcdfe6; border-bottom: 1px solid #dcdfe6; display: flex; align-items: center; padding: 0 10px; }
.sheet-label { background: #f5f7fa; font-weight: 600; }
.span-3 { grid-column: span 3; }
.span-5 { grid-column: span 5; }
.section-bar { display: flex; align-items: center; justify-content: center; border: 1px solid #dcdfe6; border-top: 0; padding: 8px 10px; font-weight: 600; background: #f5f7fa; }
.warning-text { color: #f56c6c; padding: 12px 4px; }
.sheet-table { width: 100%; }
.extra-grid { margin-top: 0; }
</style>
