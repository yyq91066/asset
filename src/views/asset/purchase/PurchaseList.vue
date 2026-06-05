<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryRef"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item
        label="名称"
        prop="title"
      >
        <el-input
          v-model="queryParams.title"
          placeholder="请输入名称"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="采购单号"
        prop="purchaseNo"
      >
        <el-input
          v-model="queryParams.purchaseNo"
          placeholder="请输入采购单号"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="采购申请人"
        prop="purchaseUser"
      >
        <el-input
          v-model="queryParams.purchaseUser"
          placeholder="请输入采购申请人"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="类别"
        prop="category"
      >
        <el-input
          v-model="queryParams.category"
          placeholder="请输入类别"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          icon="Search"
          @click="handleQuery"
          >搜索</el-button
        >
        <el-button
          icon="Refresh"
          @click="resetQuery"
          >重置</el-button
        >
      </el-form-item>
    </el-form>

    <el-row
      :gutter="10"
      class="mb8"
    >
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="Plus"
          @click="handleAdd"
          v-hasPermi="['purchase:purchase:add']"
          >新增</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['purchase:purchase:edit']"
          >修改</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['purchase:purchase:remove']"
          >删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['purchase:purchase:export']"
          >导出</el-button
        >
      </el-col>
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      :data="purchaseList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column
        type="selection"
        width="55"
        align="center"
      />
      <el-table-column
        label="名称"
        align="center"
        prop="title"
      />
      <el-table-column
        label="文档状态"
        align="center"
        prop="status"
      />
      <el-table-column
        label="采购单号"
        align="center"
        prop="purchaseNo"
      />
      <el-table-column
        label="申请人"
        align="center"
        prop="purchaseUser"
      />
      <el-table-column
        label="采购申请日期"
        align="center"
        prop="applyTime"
        width="130"
      >
        <template #default="scope">
          <span>{{ parseTime(scope.row.applyTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="备注"
        align="center"
        prop="remark"
      />
      <el-table-column
        label="类别"
        align="center"
        prop="category"
      />
      <el-table-column
        label="申请部门"
        align="center"
        prop="applyDeptName"
      />
      <el-table-column
        label="合计金额"
        align="center"
        prop="totalAmount"
      />
      <el-table-column
        label="采购事项"
        align="center"
        prop="purchaseMatter"
      />
      <el-table-column
        label="审批通过时间"
        align="center"
        prop="approvedTime"
        width="130"
      >
        <template #default="scope">
          <span>{{ parseTime(scope.row.approvedTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            link
            type="primary"
            icon="View"
            @click="handleViewData(scope.row)"
            v-hasPermi="['purchase:purchase:query']"
            >详情</el-button
          >
          <el-button
            link
            type="primary"
            icon="Edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['purchase:purchase:edit']"
            >修改</el-button
          >
          <el-button
            link
            type="primary"
            icon="Delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['purchase:purchase:remove']"
            >删除</el-button
          >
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

    <!-- 采购模块详情抽屉 -->
    <purchase-view-drawer ref="purchaseViewRef" />
    <!-- 添加或修改采购模块对话框 -->
    <el-dialog
      :title="title"
      v-model="open"
      width="500px"
      append-to-body
    >
      <el-form
        ref="purchaseRef"
        :model="form"
        :rules="rules"
        label-width="100px"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item
              label="名称"
              prop="title"
            >
              <el-input
                v-model="form.title"
                placeholder="请输入名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="采购单号"
              prop="purchaseNo"
            >
              <el-input
                v-model="form.purchaseNo"
                placeholder="请输入采购单号"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="采购申请人"
              prop="purchaseUser"
            >
              <el-input
                v-model="form.purchaseUser"
                placeholder="请输入采购申请人"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="采购申请日期"
              prop="applyTime"
            >
              <el-date-picker
                clearable
                v-model="form.applyTime"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择采购申请日期"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="备注"
              prop="remark"
            >
              <el-input
                v-model="form.remark"
                placeholder="请输入备注"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="类别"
              prop="category"
            >
              <el-input
                v-model="form.category"
                placeholder="请输入类别"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="合计金额"
              prop="totalAmount"
            >
              <el-input
                v-model="form.totalAmount"
                placeholder="请输入合计金额"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="附件"
              prop="attachment"
            >
              <file-upload v-model="form.attachment" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="采购事项"
              prop="purchaseMatter"
            >
              <el-input
                v-model="form.purchaseMatter"
                placeholder="请输入采购事项"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="center">采购明细信息</el-divider>
        <el-row
          :gutter="10"
          class="mb8"
        >
          <el-col :span="1.5">
            <el-button
              type="primary"
              icon="Plus"
              @click="handleAddAssetPurchaseDetail"
              >添加</el-button
            >
          </el-col>
          <el-col :span="1.5">
            <el-button
              type="danger"
              icon="Delete"
              @click="handleDeleteAssetPurchaseDetail"
              >删除</el-button
            >
          </el-col>
        </el-row>
        <el-table
          :data="assetPurchaseDetailList"
          @selection-change="handleAssetPurchaseDetailSelectionChange"
          ref="assetPurchaseDetail"
        >
          <el-table-column
            type="selection"
            width="50"
            align="center"
          />
          <el-table-column
            label="序号"
            width="60"
          >
            <template #default="{ $index }">
              {{ $index + 1 }}
            </template>
          </el-table-column>
          <el-table-column
            label="名称"
            prop="title"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.title"
                placeholder="请输入名称"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="创建人标识"
            prop="userGuid"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.userGuid"
                placeholder="请输入创建人标识"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="创建人姓名"
            prop="userName"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.userName"
                placeholder="请输入创建人姓名"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="状态(1正常/0禁用等，自定义业务值)"
            prop="status"
            width="150"
          >
            <template #default="scope">
              <el-select
                v-model="scope.row.status"
                placeholder="请选择状态(1正常/0禁用等，自定义业务值)"
              >
                <el-option
                  label="请选择字典生成"
                  value=""
                />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column
            label="申购单id"
            prop="assetApplyId"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.assetApplyId"
                placeholder="请输入申购单id"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="申购明细单id"
            prop="assetApplyDetailId"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.assetApplyDetailId"
                placeholder="请输入申购明细单id"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="资产名称"
            prop="assetName"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.assetName"
                placeholder="请输入资产名称"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="规格型号"
            prop="specModel"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.specModel"
                placeholder="请输入规格型号"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="单位"
            prop="unit"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.unit"
                placeholder="请输入单位"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="申购数量"
            prop="applyQuantity"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.applyQuantity"
                placeholder="请输入申购数量"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="本次采购数量"
            prop="purchaseQuantity"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.purchaseQuantity"
                placeholder="请输入本次采购数量"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="单价"
            prop="unitPrice"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.unitPrice"
                placeholder="请输入单价"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="小计"
            prop="subtotal"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.subtotal"
                placeholder="请输入小计"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="采购人ID"
            prop="purchaserId"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.purchaserId"
                placeholder="请输入采购人ID"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="采购人姓名"
            prop="purchaserName"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.purchaserName"
                placeholder="请输入采购人姓名"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="供应商ID"
            prop="supplierId"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.supplierId"
                placeholder="请输入供应商ID"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="供应商名称"
            prop="supplierName"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.supplierName"
                placeholder="请输入供应商名称"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="采购时间"
            prop="purchaseTime"
            width="240"
          >
            <template #default="scope">
              <el-date-picker
                clearable
                v-model="scope.row.purchaseTime"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择采购时间"
              >
              </el-date-picker>
            </template>
          </el-table-column>
          <el-table-column
            label="已入库数量"
            prop="inboundQuantity"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.inboundQuantity"
                placeholder="请输入已入库数量"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="备注"
            prop="remark"
            width="150"
          >
            <template #default="scope">
              <el-input
                v-model="scope.row.remark"
                placeholder="请输入备注"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="采购状态"
            prop="purchaseStatus"
            width="150"
          >
            <template #default="scope">
              <el-select
                v-model="scope.row.purchaseStatus"
                placeholder="请选择采购状态"
              >
                <el-option
                  label="请选择字典生成"
                  value=""
                />
              </el-select>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button
            type="primary"
            @click="submitForm"
            >确 定</el-button
          >
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="PurchaseList">
  import { listPurchase, delPurchase, addPurchase, updatePurchase } from '@/api/asset/purchase/purchase.js';

  const { proxy } = getCurrentInstance();

  const purchaseList = ref([]);
  const assetPurchaseDetailList = ref([]);
  const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
  const checkedAssetPurchaseDetail = ref([]);
  const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref('');

  const data = reactive({
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
      title: undefined,
      userGuid: undefined,
      userName: undefined,
      status: undefined,
      purchaseNo: undefined,
      purchaseUser: undefined,
      purchaseUserId: undefined,
      applyTime: undefined,
      category: undefined,
      applyDeptName: undefined,
      applyDeptId: undefined,
      totalAmount: undefined,
      attachment: undefined,
      purchaseMatter: undefined,
      processInstanceId: undefined,
      approvedTime: undefined,
    },
    rules: {},
  });

  const { queryParams, form, rules } = toRefs(data);

  /** 查询采购模块列表 */
  function getList() {
    loading.value = true;
    listPurchase(queryParams.value).then((response) => {
      purchaseList.value = response.rows;
      total.value = response.total;
      loading.value = false;
    });
  }

  /** 取消按钮 */
  function cancel() {
    open.value = false;
    reset();
  }

  /** 表单重置 */
  function reset() {
    form.value = {
      guid: null,
      title: null,
      userGuid: null,
      userName: null,
      createTime: null,
      updateTime: null,
      status: null,
      purchaseNo: null,
      purchaseUser: null,
      purchaseUserId: null,
      applyTime: null,
      remark: null,
      category: null,
      applyDeptName: null,
      applyDeptId: null,
      totalAmount: null,
      attachment: null,
      purchaseMatter: null,
      processInstanceId: null,
      approvedTime: null,
    };
    assetPurchaseDetailList.value = [];
    proxy.resetForm('purchaseRef');
  }

  /** 搜索按钮操作 */
  function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
  }

  /** 重置按钮操作 */
  function resetQuery() {
    proxy.resetForm('queryRef');
    handleQuery();
  }

  /** 多选框选中数据 */
  function handleSelectionChange(selection) {
    ids.value = selection.map((item) => item.guid);
    single.value = selection.length != 1;
    multiple.value = !selection.length;
  }

  /** 新增按钮操作 */
  function handleAdd() {
    proxy.$router.push({
      path: '/asset/purchase-create',
    });
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    const _guid = row.guid || ids.value;
    proxy.$router.push({
      path: '/asset/purchase-update/' + _guid,
    });
  }

  /** 提交按钮 */
  function submitForm() {
    proxy.$refs['purchaseRef'].validate((valid) => {
      if (valid) {
        form.value.assetPurchaseDetailList = assetPurchaseDetailList.value;
        if (form.value.guid != null) {
          updatePurchase(form.value).then(() => {
            proxy.$modal.msgSuccess('修改成功');
            open.value = false;
            getList();
          });
        } else {
          addPurchase(form.value).then(() => {
            proxy.$modal.msgSuccess('新增成功');
            open.value = false;
            getList();
          });
        }
      }
    });
  }

  /** 删除按钮操作 */
  function handleDelete(row) {
    const _guids = row.guid || ids.value;
    proxy.$modal
      .confirm('是否确认删除采购模块编号为"' + _guids + '"的数据项？')
      .then(function () {
        return delPurchase(_guids);
      })
      .then(() => {
        getList();
        proxy.$modal.msgSuccess('删除成功');
      })
      .catch(() => {});
  }

  /** 采购明细添加按钮操作 */
  function handleAddAssetPurchaseDetail() {
    let obj = {};
    obj.title = undefined;
    obj.userGuid = undefined;
    obj.userName = undefined;
    obj.status = undefined;
    obj.assetApplyId = undefined;
    obj.assetApplyDetailId = undefined;
    obj.assetName = undefined;
    obj.specModel = undefined;
    obj.unit = undefined;
    obj.applyQuantity = undefined;
    obj.purchaseQuantity = undefined;
    obj.unitPrice = undefined;
    obj.subtotal = undefined;
    obj.purchaserId = undefined;
    obj.purchaserName = undefined;
    obj.supplierId = undefined;
    obj.supplierName = undefined;
    obj.purchaseTime = undefined;
    obj.inboundQuantity = undefined;
    obj.remark = undefined;
    obj.purchaseStatus = undefined;
    assetPurchaseDetailList.value.push(obj);
  }

  /** 采购明细删除按钮操作 */
  function handleDeleteAssetPurchaseDetail() {
    if (checkedAssetPurchaseDetail.value.length == 0) {
      proxy.$modal.msgError('请先选择要删除的采购明细数据');
    } else {
      const assetPurchaseDetails = assetPurchaseDetailList.value;
      const checkedAssetPurchaseDetails = checkedAssetPurchaseDetail.value;
      assetPurchaseDetailList.value = assetPurchaseDetails.filter(function (item) {
        return checkedAssetPurchaseDetails.indexOf(item.index) == -1;
      });
    }
  }

  /** 复选框选中数据 */
  function handleAssetPurchaseDetailSelectionChange(selection) {
    checkedAssetPurchaseDetail.value = selection.map((item) => item.index);
  }

  /** 详情按钮操作 */
  function handleViewData(row) {
    proxy.$router.push({
      path: '/asset/purchase-view/' + row.guid,
    });
  }

  /** 导出按钮操作 */
  function handleExport() {
    proxy.download(
      'purchase/purchase/export',
      {
        ...queryParams.value,
      },
      `purchase_${new Date().getTime()}.xlsx`
    );
  }

  getList();
</script>
