<template>
  <div class="app-container inbound-page">
    <div class="page-actions">
      <el-button :loading="saving" @click="submitForm('0')">暂存</el-button>
      <el-button type="primary" :loading="saving" @click="submitForm('1')">提交</el-button>
      <el-button @click="goBack">返回</el-button>
    </div>
    <el-form ref="inboundRef" v-loading="loading" :model="form" :rules="rules" class="sheet-form">
      <h2 class="sheet-title">入库单</h2>
      <div class="sheet-grid">
        <div class="sheet-label required">标题</div><div class="sheet-field span-5"><el-form-item prop="title"><el-input v-model="form.title" placeholder="请输入入库单标题" /></el-form-item></div>
        <div class="sheet-label">类别</div><div class="sheet-value">{{ form.category }}</div>
        <div class="sheet-label">申请单编号</div><div class="sheet-value muted">{{ form.inboundNo || '（提交时系统自动生成）' }}</div>
        <div class="sheet-label">申请人</div><div class="sheet-field"><el-input v-model="form.userName" placeholder="请输入申请人" /></div>
        <div class="sheet-label">申请日期</div><div class="sheet-field"><el-date-picker v-model="form.applyTime" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" class="full-width" /></div>
      </div>

      <div class="section-bar"><span>关联采购单</span><el-button type="primary" @click="handleChoosePurchase">搜索</el-button></div>
      <el-table :data="purchaseList" border class="sheet-table">
        <el-table-column label="序号" type="index" width="60" align="center" />
        <el-table-column label="申请单编号" min-width="130"><template #default="s"><el-input v-model="s.row.purchaseNo" @change="syncDetailFromPurchase(s.row)" /></template></el-table-column>
        <el-table-column label="资产名称" min-width="140"><template #default="s"><el-input v-model="s.row.assetName" @change="syncDetailFromPurchase(s.row)" /></template></el-table-column>
        <el-table-column label="规格型号" min-width="120"><template #default="s"><el-input v-model="s.row.specModel" /></template></el-table-column>
        <el-table-column label="单位" width="90"><template #default="s"><el-input v-model="s.row.unit" /></template></el-table-column>
        <el-table-column label="单价" width="110"><template #default="s"><el-input-number v-model="s.row.unitPrice" :min="0" :precision="2" :controls="false" /></template></el-table-column>
        <el-table-column label="采购数量" width="120"><template #default="s"><el-input-number v-model="s.row.purchaseQuantity" :min="0" :precision="2" :controls="false" @change="syncDetailFromPurchase(s.row)" /></template></el-table-column>
        <el-table-column label="已到数量" width="120"><template #default="s"><el-input-number v-model="s.row.arrivedQuantity" :min="0" :precision="2" :controls="false" @change="syncDetailFromPurchase(s.row)" /></template></el-table-column>
        <el-table-column label="采购人" min-width="120"><template #default="s"><el-input v-model="s.row.purchaserName" /></template></el-table-column>
        <el-table-column label="供应商" min-width="140"><template #default="s"><el-input v-model="s.row.supplierName" /></template></el-table-column>
        <el-table-column label="采购日期" width="145"><template #default="s"><el-date-picker v-model="s.row.purchaseTime" type="date" value-format="YYYY-MM-DD" class="table-date" /></template></el-table-column>
        <el-table-column label="操作" width="80" align="center" fixed="right"><template #default="{ $index }"><el-button link type="danger" icon="CircleClose" @click="deletePurchaseRow($index)" /></template></el-table-column>
      </el-table>

      <div class="section-bar center">入库资产清单</div>
      <div class="warning-text">资产的到货数量不能高于采购数量 - 已到数量</div>
      <el-table :data="detailList" border class="sheet-table">
        <el-table-column label="序号" type="index" width="60" align="center" />
        <el-table-column label="申请单编号" min-width="130"><template #default="s"><el-input v-model="s.row.purchaseNo" /></template></el-table-column>
        <el-table-column label="资产名称" min-width="140"><template #default="s"><el-input v-model="s.row.assetName" /></template></el-table-column>
        <el-table-column label="采购数量" width="120"><template #default="s"><el-input-number v-model="s.row.purchaseQuantity" :min="0" :precision="2" :controls="false" /></template></el-table-column>
        <el-table-column label="已到数量" width="120"><template #default="s"><el-input-number v-model="s.row.arrivedQuantity" :min="0" :precision="2" :controls="false" /></template></el-table-column>
        <el-table-column label="资产类别" min-width="130"><template #default="s"><el-input v-model="s.row.assetCategory" /></template></el-table-column>
        <el-table-column label="资产序列号" min-width="140"><template #default="s"><el-input v-model="s.row.assetSerialNo" /></template></el-table-column>
        <el-table-column label="资产编码" min-width="130"><template #default="s"><el-input v-model="s.row.assetCode" /></template></el-table-column>
        <el-table-column label="组织机构代码" min-width="140"><template #default="s"><el-input v-model="s.row.orgCode" /></template></el-table-column>
        <el-table-column label="到货数量" width="120"><template #default="s"><el-input-number v-model="s.row.arrivalQuantity" :min="0" :precision="2" :controls="false" /></template></el-table-column>
        <el-table-column label="操作" width="80" align="center" fixed="right"><template #default="{ $index }"><el-button link type="danger" icon="CircleClose" @click="deleteDetailRow($index)" /></template></el-table-column>
      </el-table>

      <div class="sheet-grid extra-grid">
        <div class="sheet-label">附件</div><div class="sheet-field span-5"><file-upload v-model="form.attachment" /></div>
        <div class="sheet-label">是否生成资产卡片</div><div class="sheet-field"><el-radio-group v-model="form.generateAssetCard"><el-radio label="1">是</el-radio><el-radio label="0">否</el-radio></el-radio-group></div>
        <div class="sheet-label">资产卡片是否按到货数量拆分</div><div class="sheet-field span-3"><el-radio-group v-model="form.splitByArrivalQuantity"><el-radio label="1">是</el-radio><el-radio label="0">否</el-radio></el-radio-group></div>
      </div>
    </el-form>
  </div>
</template>

<script setup name="InboundUpdate">
import { loadEditInbound, updateInbound } from '@/api/asset/inbound/inbound.js'

const { proxy } = getCurrentInstance()
const route = useRoute()
const loading = ref(false)
const saving = ref(false)
const form = ref(emptyForm())
const purchaseList = ref([])
const detailList = ref([])
const rules = { title: [{ required: true, message: '标题不能为空', trigger: 'blur' }] }

function nowText() { const d = new Date(); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:00` }
function dateText() { return nowText().slice(0, 10) }
function emptyForm() { return { title: '', category: '日常办公/入库单模板', inboundNo: '', userName: '', applyTime: nowText(), status: '0', attachment: '', generateAssetCard: '1', splitByArrivalQuantity: '1' } }
function emptyPurchase() { return { purchaseNo: '', assetName: '', specModel: '', unit: '', unitPrice: 0, purchaseQuantity: 1, arrivedQuantity: 0, purchaserName: '', supplierName: '', purchaseTime: dateText() } }
function emptyDetail() { return { purchaseNo: '', assetName: '', purchaseQuantity: 1, arrivedQuantity: 0, assetCategory: '', assetSerialNo: '', assetCode: '', orgCode: '', arrivalQuantity: 1 } }
function handleChoosePurchase() { purchaseList.value.push(emptyPurchase()); detailList.value.push(emptyDetail()) }
function syncDetailFromPurchase(row) { const idx = purchaseList.value.indexOf(row); const detail = detailList.value[idx]; if (!detail) return; Object.assign(detail, { purchaseNo: row.purchaseNo, assetName: row.assetName, purchaseQuantity: row.purchaseQuantity, arrivedQuantity: row.arrivedQuantity, purchaseId: row.purchaseId, purchaseDetailId: row.purchaseDetailId }) }
function deletePurchaseRow(index) { purchaseList.value.splice(index, 1); detailList.value.splice(index, 1) }
function deleteDetailRow(index) { detailList.value.splice(index, 1) }
function validateArrival() { for (const item of detailList.value) { const canArrive = Number(item.purchaseQuantity || 0) - Number(item.arrivedQuantity || 0); if (Number(item.arrivalQuantity || 0) <= 0) { proxy.$modal.msgError('到货数量必须大于0'); return false } if (Number(item.arrivalQuantity || 0) > canArrive) { proxy.$modal.msgError(`资产[${item.assetName || ''}]到货数量不能大于采购数量减已到数量`); return false } } return true }
function submitForm(status) { proxy.$refs.inboundRef.validate((valid) => { if (!valid || !validateArrival()) return; saving.value = true; form.value.status = status; form.value.assetInboundPurchaseList = purchaseList.value; form.value.assetInboundDetailList = detailList.value; updateInbound(form.value).then(() => { proxy.$modal.msgSuccess(status === '1' ? '提交成功' : '暂存成功'); goBack() }).catch((error) => proxy.$modal.msgError(error?.msg || '保存资产入库失败')).finally(() => { saving.value = false }) }) }
function goBack() { proxy.$tab.closeOpenPage({ path: '/asset/inbound' }) }
function loadDetail() {
  loading.value = true
  loadEditInbound(route.params.guid).then((response) => {
    form.value = response.data || emptyForm()
    purchaseList.value = form.value.assetInboundPurchaseList || []
    detailList.value = form.value.assetInboundDetailList || []
  }).catch((error) => proxy.$modal.msgError(error?.msg || '加载资产入库失败'))
    .finally(() => { loading.value = false })
}
loadDetail()
</script>

<style scoped>
.inbound-page { background: #fff; }
.page-actions { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 18px; }
.sheet-title { text-align: center; margin: 8px 0 32px; font-size: 22px; font-weight: 700; }
.sheet-grid { display: grid; grid-template-columns: 150px 1fr 150px 1fr 150px 1fr; border-top: 1px solid #dcdfe6; border-left: 1px solid #dcdfe6; }
.sheet-label, .sheet-value, .sheet-field { min-height: 42px; border-right: 1px solid #dcdfe6; border-bottom: 1px solid #dcdfe6; display: flex; align-items: center; padding: 0 10px; }
.sheet-label { background: #f5f7fa; font-weight: 600; }
.required::after { content: '*'; color: #f56c6c; margin-left: 4px; }
.sheet-field :deep(.el-form-item) { width: 100%; margin-bottom: 0; }
.span-3 { grid-column: span 3; }
.span-5 { grid-column: span 5; }
.muted { color: #606266; }
.full-width { width: 100%; }
.section-bar { display: flex; align-items: center; gap: 12px; border: 1px solid #dcdfe6; border-top: 0; padding: 8px 10px; font-weight: 600; background: #f5f7fa; }
.section-bar.center { justify-content: center; }
.warning-text { color: #f56c6c; padding: 10px 4px; }
.sheet-table { width: 100%; }
.sheet-table :deep(.el-input-number) { width: 100%; }
.table-date { width: 130px; }
.extra-grid { margin-top: 0; }
</style>

