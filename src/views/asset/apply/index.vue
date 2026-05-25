<template>
  <div class="app-container asset-apply-page">
    <template v-if="viewMode === 'list'">
      <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="88px">
        <el-form-item label="申购单号" prop="applyNo">
          <el-input
            v-model="queryParams.applyNo"
            placeholder="请输入申购单编号"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item label="标题" prop="title">
          <el-input
            v-model="queryParams.title"
            placeholder="请输入标题"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item label="类别" prop="category">
          <el-input
            v-model="queryParams.category"
            placeholder="请输入类别"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item label="申请人" prop="applyUser">
          <el-input
            v-model="queryParams.applyUser"
            placeholder="请输入申请人"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item label="申请部门" prop="applyDept">
          <el-input
            v-model="queryParams.applyDept"
            placeholder="请输入申请部门"
            clearable
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item label="申请日期" prop="applyDate">
          <el-date-picker
            v-model="queryParams.applyDate"
            clearable
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="请选择申请日期"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
          <el-button icon="Refresh" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>

      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAdd"
            v-hasPermi="['asset:apply:add']"
          >新增</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
            type="success"
            plain
            icon="Edit"
            :disabled="single"
            @click="handleUpdate"
            v-hasPermi="['asset:apply:edit']"
          >修改</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
            type="danger"
            plain
            icon="Delete"
            :disabled="multiple"
            @click="handleDelete"
            v-hasPermi="['asset:apply:remove']"
          >删除</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
            type="warning"
            plain
            icon="Download"
            @click="handleExport"
            v-hasPermi="['asset:apply:export']"
          >导出</el-button>
        </el-col>
        <right-toolbar v-model:showSearch="showSearch" @queryTable="getList" />
      </el-row>

      <el-table v-loading="loading" :data="applyList" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="序号" type="index" width="60" align="center" :index="indexMethod" />
        <el-table-column label="标题" align="center" prop="title" />
        <el-table-column label="申购单编号" align="center" prop="applyNo" />
        <el-table-column label="申请人" align="center" prop="applyUser" />
        <el-table-column label="申请日期" align="center" prop="applyDate" width="180">
          <template #default="scope">
            <span>{{ parseTime(scope.row.applyDate, '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="文档状态" align="center" prop="status" />
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template #default="scope">
            <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['asset:apply:edit']">修改</el-button>
            <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['asset:apply:remove']">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <pagination
        v-show="total > 0"
        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
      />
    </template>

    <template v-else>
      <div class="apply-toolbar">
        <div class="apply-breadcrumb">
          <span>资产管理</span>
          <el-icon><ArrowRight /></el-icon>
          <span>资产申购单</span>
        </div>
        <div class="apply-actions">
          <el-button @click="submitForm('暂存')">暂存</el-button>
          <el-button type="primary" @click="submitForm('已提交')">提交</el-button>
          <el-button @click="cancel">返回</el-button>
        </div>
      </div>

      <el-form ref="applyRef" :model="form" :rules="rules" class="sheet-form">
        <h2 class="sheet-title">资产申购单</h2>

        <div class="sheet-grid sheet-basic">
          <div class="sheet-label required">标题</div>
          <div class="sheet-field span-3">
            <el-form-item prop="title">
              <el-input v-model="form.title" placeholder="请输入标题" />
            </el-form-item>
          </div>

          <div class="sheet-label">类别</div>
          <div class="sheet-field">
            <el-form-item prop="category">
              <el-input v-model="form.category" placeholder="请输入类别" />
            </el-form-item>
          </div>
          <div class="sheet-label">申请单编号</div>
          <div class="sheet-value muted">{{ form.applyNo || '提交时系统自动生成' }}</div>

          <div class="sheet-label">申请人</div>
          <div class="sheet-field">
            <el-form-item prop="applyUser">
              <el-input v-model="form.applyUser" placeholder="请输入申请人" />
            </el-form-item>
          </div>
          <div class="sheet-label">申请部门</div>
          <div class="sheet-field">
            <el-form-item prop="applyDept">
              <el-input v-model="form.applyDept" placeholder="请输入申请部门" />
            </el-form-item>
          </div>

          <div class="sheet-label">申请日期</div>
          <div class="sheet-field">
            <el-form-item prop="applyDate">
              <el-date-picker
                v-model="form.applyDate"
                type="datetime"
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="请选择申请日期"
                disabled
              />
            </el-form-item>
          </div>
          <div class="sheet-label">是否计划内</div>
          <div class="sheet-field">
            <el-form-item prop="isPlan">
              <el-radio-group v-model="form.isPlan">
                <el-radio label="1">是</el-radio>
                <el-radio label="0">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </div>
        </div>

        <div class="section-title">申购明细</div>
        <el-table :data="assetApplyItemList" border class="sheet-table">
          <el-table-column label="序号" width="70" align="center">
            <template #default="{ $index }">{{ $index + 1 }}</template>
          </el-table-column>
          <el-table-column label="资产名称" prop="assetName" min-width="180">
            <template #default="scope">
              <el-input v-model="scope.row.assetName" placeholder="请输入资产名称" />
            </template>
          </el-table-column>
          <el-table-column label="规格型号" prop="specModel" min-width="160">
            <template #default="scope">
              <el-input v-model="scope.row.specModel" placeholder="请输入规格型号" />
            </template>
          </el-table-column>
          <el-table-column label="单位" prop="unit" width="110">
            <template #default="scope">
              <el-input v-model="scope.row.unit" placeholder="单位" />
            </template>
          </el-table-column>
          <el-table-column label="申购数量" prop="quantity" width="130">
            <template #default="scope">
              <el-input-number v-model="scope.row.quantity" :min="0" :controls="false" @change="updateItemSubtotal(scope.row)" />
            </template>
          </el-table-column>
          <el-table-column label="预估单价" prop="estimatedPrice" width="130">
            <template #default="scope">
              <el-input-number v-model="scope.row.estimatedPrice" :min="0" :precision="2" :controls="false" @change="updateItemSubtotal(scope.row)" />
            </template>
          </el-table-column>
          <el-table-column label="小计" prop="subtotal" width="130">
            <template #default="scope">
              <el-input-number v-model="scope.row.subtotal" :min="0" :precision="2" :controls="false" @change="updateTotalAmount" />
            </template>
          </el-table-column>
          <el-table-column label="建议到货日期" prop="suggestArriveDate" min-width="180">
            <template #default="scope">
              <el-date-picker
                v-model="scope.row.suggestArriveDate"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择日期"
              />
            </template>
          </el-table-column>
          <el-table-column width="90" align="center">
            <template #header>
              <el-button link type="primary" icon="CirclePlus" @click="handleAddAssetApplyItem" />
            </template>
            <template #default="{ $index }">
              <el-button link type="danger" icon="CircleClose" @click="handleDeleteAssetApplyItem($index)" />
            </template>
          </el-table-column>
        </el-table>

        <div class="sheet-grid sheet-extra">
          <div class="sheet-label">合计</div>
          <div class="sheet-value amount">{{ totalAmountText }}</div>
          <div class="sheet-value span-2">（大写）{{ totalAmountUpperText }}</div>

          <div class="sheet-label">申请事由</div>
          <div class="sheet-field span-3">
            <el-form-item prop="applyReason">
              <el-input v-model="form.applyReason" type="textarea" :rows="4" placeholder="请输入申请事由" />
            </el-form-item>
          </div>

          <div class="sheet-label required">方式</div>
          <div class="sheet-field span-3">
            <el-form-item prop="applyType">
              <el-radio-group v-model="form.applyType">
                <el-radio label="0">新购</el-radio>
                <el-radio label="1">内部调拨</el-radio>
              </el-radio-group>
            </el-form-item>
          </div>

          <div class="sheet-label">采购询价意见</div>
          <div class="sheet-field span-3">
            <el-form-item prop="purchaseOpinion">
              <el-input v-model="form.purchaseOpinion" type="textarea" :rows="4" placeholder="请输入采购询价意见" />
            </el-form-item>
          </div>

          <div class="sheet-label">备注</div>
          <div class="sheet-field span-3">
            <el-form-item prop="remark">
              <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注" />
            </el-form-item>
          </div>
        </div>
      </el-form>
    </template>
  </div>
</template>

<script setup name="Apply">
import { ArrowRight } from "@element-plus/icons-vue"
import { listApply, getApply, delApply, addApply, updateApply } from "@/api/asset/apply"
import { parseTime } from "@/utils/ruoyi"

const { proxy } = getCurrentInstance()

const applyList = ref([])
const assetApplyItemList = ref([])
const viewMode = ref("list")
const loading = ref(true)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    applyNo: undefined,
    title: undefined,
    category: undefined,
    applyUser: undefined,
    applyDept: undefined,
    applyDate: undefined,
    isPlan: undefined,
    applyReason: undefined,
    applyType: undefined,
    purchaseOpinion: undefined,
    totalAmount: undefined,
    status: undefined
  },
  rules: {
    title: [{ required: true, message: "标题不能为空", trigger: "blur" }],
    applyType: [{ required: true, message: "请选择方式", trigger: "change" }]
  }
})

const { queryParams, form, rules } = toRefs(data)

const totalAmountText = computed(() => {
  const amount = Number(form.value.totalAmount || 0)
  return amount.toFixed(2)
})

const totalAmountUpperText = computed(() => digitUppercase(Number(form.value.totalAmount || 0)))

function getList() {
  loading.value = true
  listApply(queryParams.value).then(response => {
    applyList.value = response.rows
    total.value = response.total
    loading.value = false
  })
}

function cancel() {
  viewMode.value = "list"
  reset()
}

function reset() {
  form.value = {
    applyId: null,
    applyNo: null,
    title: "资产申购",
    category: "蓝锐集团/资产申购单模板",
    applyUser: null,
    applyDept: null,
    applyDate: parseTime(new Date(), "{y}-{m}-{d} {h}:{i}:{s}"),
    isPlan: "1",
    applyReason: null,
    applyType: "0",
    purchaseOpinion: null,
    totalAmount: 0,
    status: null,
    remark: null,
    createBy: null,
    createTime: null,
    updateBy: null,
    updateTime: null
  }
  assetApplyItemList.value = []
  proxy.resetForm("applyRef")
}

function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}

function resetQuery() {
  proxy.resetForm("queryRef")
  handleQuery()
}

function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.applyId)
  single.value = selection.length !== 1
  multiple.value = !selection.length
}

function handleAdd() {
  reset()
  handleAddAssetApplyItem()
  viewMode.value = "form"
}

function handleUpdate(row) {
  reset()
  const _applyId = row.applyId || ids.value
  getApply(_applyId).then(response => {
    form.value = {
      ...response.data,
      isPlan: response.data.isPlan != null ? String(response.data.isPlan) : "1",
      applyType: response.data.applyType != null ? String(response.data.applyType) : "0"
    }
    assetApplyItemList.value = response.data.assetApplyItemList || []
    updateTotalAmount()
    viewMode.value = "form"
  })
}

function submitForm(status) {
  proxy.$refs["applyRef"].validate(valid => {
    if (!valid) {
      return
    }
    form.value.status = status
    form.value.totalAmount = Number(form.value.totalAmount || 0).toFixed(2)
    form.value.assetApplyItemList = assetApplyItemList.value
    const request = form.value.applyId != null ? updateApply : addApply
    request(form.value).then(() => {
      proxy.$modal.msgSuccess(status === "暂存" ? "暂存成功" : "提交成功")
      viewMode.value = "list"
      getList()
    })
  })
}

function handleDelete(row) {
  const _applyIds = row.applyId || ids.value
  proxy.$modal.confirm('是否确认删除资产申购编号为"' + _applyIds + '"的数据项？').then(function() {
    return delApply(_applyIds)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

function handleAddAssetApplyItem() {
  assetApplyItemList.value.push({
    assetName: undefined,
    specModel: undefined,
    unit: undefined,
    quantity: 1,
    estimatedPrice: 0,
    subtotal: 0,
    suggestArriveDate: undefined,
    remark: undefined
  })
}

function handleDeleteAssetApplyItem(index) {
  assetApplyItemList.value.splice(index, 1)
  updateTotalAmount()
}

function updateItemSubtotal(row) {
  const quantity = Number(row.quantity || 0)
  const price = Number(row.estimatedPrice || 0)
  row.subtotal = Number((quantity * price).toFixed(2))
  updateTotalAmount()
}

function updateTotalAmount() {
  form.value.totalAmount = assetApplyItemList.value
    .reduce((sum, item) => sum + Number(item.subtotal || 0), 0)
    .toFixed(2)
}

function handleExport() {
  proxy.download('asset/apply/export', {
    ...queryParams.value
  }, `apply_${new Date().getTime()}.xlsx`)
}

function indexMethod(index) {
  return (queryParams.value.pageNum - 1) * queryParams.value.pageSize + index + 1
}

function digitUppercase(n) {
  if (!n) {
    return "零元整"
  }
  const fraction = ["角", "分"]
  const digit = ["零", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖"]
  const unit = [["元", "万", "亿"], ["", "拾", "佰", "仟"]]
  let num = Math.abs(n)
  let s = ""
  fraction.forEach((item, index) => {
    s += (digit[Math.floor(num * 10 * Math.pow(10, index)) % 10] + item).replace(/零./, "")
  })
  s = s || "整"
  num = Math.floor(num)
  for (let i = 0; i < unit[0].length && num > 0; i++) {
    let p = ""
    for (let j = 0; j < unit[1].length && num > 0; j++) {
      p = digit[num % 10] + unit[1][j] + p
      num = Math.floor(num / 10)
    }
    s = p.replace(/(零.)*零$/, "").replace(/^$/, "零") + unit[0][i] + s
  }
  return s.replace(/(零.)*零元/, "元").replace(/(零.)+/g, "零").replace(/^整$/, "零元整")
}

getList()
</script>

<style scoped>
.asset-apply-page {
  background: #fff;
}

.apply-toolbar {
  position: sticky;
  top: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
  padding: 0 8px 12px;
  background: #fff;
  border-bottom: 1px solid #e5e6eb;
}

.apply-breadcrumb,
.apply-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.apply-breadcrumb {
  color: #606266;
  font-size: 13px;
}

.sheet-form {
  padding-top: 18px;
  color: #303133;
}

.sheet-title {
  margin: 0 0 28px;
  text-align: center;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 0;
}

.sheet-grid {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr) 150px minmax(0, 1fr);
  border-top: 1px solid #dcdfe6;
  border-left: 1px solid #dcdfe6;
}

.sheet-label,
.sheet-value,
.sheet-field {
  min-height: 42px;
  padding: 6px 10px;
  border-right: 1px solid #dcdfe6;
  border-bottom: 1px solid #dcdfe6;
}

.sheet-label {
  display: flex;
  align-items: center;
  background: #f5f7fa;
  font-weight: 500;
}

.sheet-label.required::after {
  content: "*";
  margin-left: 4px;
  color: #f56c6c;
}

.sheet-value {
  display: flex;
  align-items: center;
}

.sheet-field :deep(.el-form-item) {
  margin-bottom: 0;
}

.sheet-field :deep(.el-input__wrapper),
.sheet-field :deep(.el-textarea__inner) {
  box-shadow: none;
}

.sheet-field :deep(.el-date-editor.el-input),
.sheet-field :deep(.el-date-editor.el-input__wrapper),
.sheet-table :deep(.el-date-editor.el-input),
.sheet-table :deep(.el-date-editor.el-input__wrapper),
.sheet-table :deep(.el-input-number) {
  width: 100%;
}

.span-2 {
  grid-column: span 2;
}

.span-3 {
  grid-column: span 3;
}

.muted {
  color: #909399;
}

.section-title {
  height: 42px;
  margin-top: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
  border: 1px solid #dcdfe6;
  border-bottom: none;
  font-weight: 500;
}

.sheet-table {
  width: 100%;
}

.sheet-table :deep(.el-input__wrapper) {
  box-shadow: none;
}

.sheet-extra {
  border-top: none;
}

.amount {
  font-weight: 600;
}

@media (max-width: 900px) {
  .apply-toolbar {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .sheet-grid {
    grid-template-columns: 120px minmax(0, 1fr);
  }

  .span-2,
  .span-3 {
    grid-column: span 1;
  }
}
</style>
