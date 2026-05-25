<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="申购单编号" prop="applyNo">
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
        <el-date-picker clearable
          v-model="queryParams.applyDate"
          type="date"
          value-format="YYYY-MM-DD"
          placeholder="请选择申请日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="是否计划内：0否 1是" prop="isPlan">
        <el-input
          v-model="queryParams.isPlan"
          placeholder="请输入是否计划内：0否 1是"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="合计金额" prop="totalAmount">
        <el-input
          v-model="queryParams.totalAmount"
          placeholder="请输入合计金额"
          clearable
          @keyup.enter="handleQuery"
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
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="applyList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="申购ID" align="center" prop="applyId" />
      <el-table-column label="申购单编号" align="center" prop="applyNo" />
      <el-table-column label="标题" align="center" prop="title" />
      <el-table-column label="类别" align="center" prop="category" />
      <el-table-column label="申请人" align="center" prop="applyUser" />
      <el-table-column label="申请部门" align="center" prop="applyDept" />
      <el-table-column label="申请日期" align="center" prop="applyDate" width="180">
        <template #default="scope">
          <span>{{ parseTime(scope.row.applyDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否计划内：0否 1是" align="center" prop="isPlan" />
      <el-table-column label="申请事由" align="center" prop="applyReason" />
      <el-table-column label="方式：0新购 1内部调拨" align="center" prop="applyType" />
      <el-table-column label="采购询价意见" align="center" prop="purchaseOpinion" />
      <el-table-column label="合计金额" align="center" prop="totalAmount" />
      <el-table-column label="状态：0暂存 1待审批 2通过 3驳回" align="center" prop="status" />
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['asset:apply:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['asset:apply:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改资产申购对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="applyRef" :model="form" :rules="rules" label-width="100px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="申购单编号" prop="applyNo">
              <el-input v-model="form.applyNo" placeholder="请输入申购单编号" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="标题" prop="title">
              <el-input v-model="form.title" placeholder="请输入标题" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="类别" prop="category">
              <el-input v-model="form.category" placeholder="请输入类别" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="申请人" prop="applyUser">
              <el-input v-model="form.applyUser" placeholder="请输入申请人" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="申请部门" prop="applyDept">
              <el-input v-model="form.applyDept" placeholder="请输入申请部门" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="申请日期" prop="applyDate">
              <el-date-picker clearable
                v-model="form.applyDate"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择申请日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="是否计划内：0否 1是" prop="isPlan">
              <el-input v-model="form.isPlan" placeholder="请输入是否计划内：0否 1是" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="申请事由" prop="applyReason">
              <el-input v-model="form.applyReason" type="textarea" placeholder="请输入内容" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="采购询价意见" prop="purchaseOpinion">
              <el-input v-model="form.purchaseOpinion" type="textarea" placeholder="请输入内容" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="合计金额" prop="totalAmount">
              <el-input v-model="form.totalAmount" placeholder="请输入合计金额" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="center">资产申购明细信息</el-divider>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" icon="Plus" @click="handleAddAssetApplyItem">添加</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="danger" icon="Delete" @click="handleDeleteAssetApplyItem">删除</el-button>
          </el-col>
        </el-row>
        <el-table :data="assetApplyItemList" @selection-change="handleAssetApplyItemSelectionChange" ref="assetApplyItem">
          <el-table-column type="selection" width="50" align="center" />
          <el-table-column label="序号" width="60">
            <template #default="{ $index }">
              {{ $index + 1 }}
            </template>
          </el-table-column>
          <el-table-column label="资产名称" prop="assetName" width="150">
            <template #default="scope">
              <el-input v-model="scope.row.assetName" placeholder="请输入资产名称" />
            </template>
          </el-table-column>
          <el-table-column label="规格型号" prop="specModel" width="150">
            <template #default="scope">
              <el-input v-model="scope.row.specModel" placeholder="请输入规格型号" />
            </template>
          </el-table-column>
          <el-table-column label="单位" prop="unit" width="150">
            <template #default="scope">
              <el-input v-model="scope.row.unit" placeholder="请输入单位" />
            </template>
          </el-table-column>
          <el-table-column label="申购数量" prop="quantity" width="150">
            <template #default="scope">
              <el-input v-model="scope.row.quantity" placeholder="请输入申购数量" />
            </template>
          </el-table-column>
          <el-table-column label="预计单价" prop="estimatedPrice" width="150">
            <template #default="scope">
              <el-input v-model="scope.row.estimatedPrice" placeholder="请输入预计单价" />
            </template>
          </el-table-column>
          <el-table-column label="小计" prop="subtotal" width="150">
            <template #default="scope">
              <el-input v-model="scope.row.subtotal" placeholder="请输入小计" />
            </template>
          </el-table-column>
          <el-table-column label="建议到货日期" prop="suggestArriveDate" width="240">
            <template #default="scope">
              <el-date-picker clearable
                v-model="scope.row.suggestArriveDate"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择建议到货日期">
              </el-date-picker>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="Apply">
import { listApply, getApply, delApply, addApply, updateApply } from "@/api/asset/apply"

const { proxy } = getCurrentInstance()

const applyList = ref([])
const assetApplyItemList = ref([])
const open = ref(false)
const loading = ref(true)
const showSearch = ref(true)
const ids = ref([])
const checkedAssetApplyItem = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)
const title = ref("")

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
    status: undefined,
  },
  rules: {
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询资产申购列表 */
function getList() {
  loading.value = true
  listApply(queryParams.value).then(response => {
    applyList.value = response.rows
    total.value = response.total
    loading.value = false
  })
}

/** 取消按钮 */
function cancel() {
  open.value = false
  reset()
}

/** 表单重置 */
function reset() {
  form.value = {
    applyId: null,
    applyNo: null,
    title: null,
    category: null,
    applyUser: null,
    applyDept: null,
    applyDate: null,
    isPlan: null,
    applyReason: null,
    applyType: null,
    purchaseOpinion: null,
    totalAmount: null,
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

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef")
  handleQuery()
}

/** 多选框选中数据 */
function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.applyId)
  single.value = selection.length != 1
  multiple.value = !selection.length
}

/** 新增按钮操作 */
function handleAdd() {
  reset()
  open.value = true
  title.value = "添加资产申购"
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const _applyId = row.applyId || ids.value
  getApply(_applyId).then(response => {
    form.value = response.data
    assetApplyItemList.value = response.data.assetApplyItemList
    open.value = true
    title.value = "修改资产申购"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["applyRef"].validate(valid => {
    if (valid) {
      form.value.assetApplyItemList = assetApplyItemList.value
      if (form.value.applyId != null) {
        updateApply(form.value).then(() => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addApply(form.value).then(() => {
          proxy.$modal.msgSuccess("新增成功")
          open.value = false
          getList()
        })
      }
    }
  })
}

/** 删除按钮操作 */
function handleDelete(row) {
  const _applyIds = row.applyId || ids.value
  proxy.$modal.confirm('是否确认删除资产申购编号为"' + _applyIds + '"的数据项？').then(function() {
    return delApply(_applyIds)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 资产申购明细添加按钮操作 */
function handleAddAssetApplyItem() {
  let obj = {}
  obj.assetName = undefined
  obj.specModel = undefined
  obj.unit = undefined
  obj.quantity = undefined
  obj.estimatedPrice = undefined
  obj.subtotal = undefined
  obj.suggestArriveDate = undefined
  obj.remark = undefined
  assetApplyItemList.value.push(obj)
}

/** 资产申购明细删除按钮操作 */
function handleDeleteAssetApplyItem() {
  if (checkedAssetApplyItem.value.length == 0) {
    proxy.$modal.msgError("请先选择要删除的资产申购明细数据")
  } else {
    const assetApplyItems = assetApplyItemList.value
    const checkedAssetApplyItems = checkedAssetApplyItem.value
    assetApplyItemList.value = assetApplyItems.filter(function(item) {
      return checkedAssetApplyItems.indexOf(item.index) == -1
    })
  }
}

/** 复选框选中数据 */
function handleAssetApplyItemSelectionChange(selection) {
  checkedAssetApplyItem.value = selection.map(item => item.index)
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('asset/apply/export', {
    ...queryParams.value
  }, `apply_${new Date().getTime()}.xlsx`)
}

getList()
</script>
