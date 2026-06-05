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
        label="资产编码"
        prop="assetCode"
      >
        <el-input
          v-model="queryParams.assetCode"
          placeholder="请输入资产编码"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="资产名称"
        prop="assetName"
      >
        <el-input
          v-model="queryParams.assetName"
          placeholder="请输入资产名称"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="使用部门"
        prop="useDeptName"
      >
        <el-input
          v-model="queryParams.useDeptName"
          placeholder="请输入使用部门名称"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="负责人"
        prop="useUserName"
      >
        <el-input
          v-model="queryParams.useUserName"
          placeholder="请输入负责人/使用人名称"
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
          v-hasPermi="['asset:card:add']"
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
          v-hasPermi="['asset:card:edit']"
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
          v-hasPermi="['asset:card:remove']"
          >删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['asset:card:export']"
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
      :data="cardList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column
        type="selection"
        width="55"
        align="center"
      />
      <el-table-column
        label="序号"
        type="index"
        width="60"
        align="left"
        :index="indexMethod"
      />
      <el-table-column
        label="资产编码"
        align="center"
        prop="assetCode"
      />
      <el-table-column
        label="资产名称"
        align="center"
        prop="assetName"
      />
      <el-table-column
        label="规格型号"
        align="center"
        prop="specModel"
      />
      <el-table-column
        label="使用部门"
        align="center"
        prop="useDeptName"
      />
      <el-table-column
        label="负责人"
        align="center"
        prop="useUserName"
      />
      <el-table-column
        label="存放地点"
        align="center"
        prop="storageLocation"
      />
      <el-table-column
        label="资产类别"
        align="center"
        prop="categoryName"
      />
      <el-table-column
        label="资产状态"
        align="center"
        prop="status"
      />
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
            v-hasPermi="['asset:card:query']"
            >详情</el-button
          >
          <el-button
            link
            type="primary"
            icon="Edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['asset:card:edit']"
            >修改</el-button
          >
          <el-button
            link
            type="primary"
            icon="Delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['asset:card:remove']"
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

    <!-- 资产卡片详情抽屉 -->
    <card-view-drawer ref="cardViewRef" />
    <!-- 添加或修改资产卡片对话框 -->
    <el-dialog
      :title="title"
      v-model="open"
      width="500px"
      append-to-body
    >
      <el-form
        ref="cardRef"
        :model="form"
        :rules="rules"
        label-width="100px"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item
              label="资产编码"
              prop="assetCode"
            >
              <el-input
                v-model="form.assetCode"
                placeholder="请输入资产编码"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="资产名称"
              prop="assetName"
            >
              <el-input
                v-model="form.assetName"
                placeholder="请输入资产名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="规格型号"
              prop="specModel"
            >
              <el-input
                v-model="form.specModel"
                placeholder="请输入规格型号"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="单位"
              prop="unit"
            >
              <el-input
                v-model="form.unit"
                placeholder="请输入单位"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="资产类别id"
              prop="categoryId"
            >
              <el-input
                v-model="form.categoryId"
                placeholder="请输入资产类别id"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="资产类别名称"
              prop="categoryName"
            >
              <el-input
                v-model="form.categoryName"
                placeholder="请输入资产类别名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="使用部门id"
              prop="useDeptId"
            >
              <el-input
                v-model="form.useDeptId"
                placeholder="请输入使用部门id"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="使用部门名称"
              prop="useDeptName"
            >
              <el-input
                v-model="form.useDeptName"
                placeholder="请输入使用部门名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="负责人/使用人id"
              prop="useUserId"
            >
              <el-input
                v-model="form.useUserId"
                placeholder="请输入负责人/使用人id"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="负责人/使用人名称"
              prop="useUserName"
            >
              <el-input
                v-model="form.useUserName"
                placeholder="请输入负责人/使用人名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="存放地点"
              prop="storageLocation"
            >
              <el-input
                v-model="form.storageLocation"
                placeholder="请输入存放地点"
              />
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
              label="${comment}"
              prop="delFlag"
            >
              <el-input
                v-model="form.delFlag"
                placeholder="请输入${comment}"
              />
            </el-form-item>
          </el-col>
        </el-row>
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

<script setup name="CardList">
  import { listCard, delCard, addCard, updateCard } from '@/api/asset/card.js';

  const { proxy } = getCurrentInstance();

  const cardList = ref([]);
  const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
  const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref('');

  const data = reactive({
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
      assetCode: undefined,
      assetName: undefined,
      specModel: undefined,
      unit: undefined,
      categoryId: undefined,
      categoryName: undefined,
      useDeptId: undefined,
      useDeptName: undefined,
      useUserId: undefined,
      useUserName: undefined,
      storageLocation: undefined,
      status: undefined,
    },
    rules: {},
  });

  const { queryParams, form, rules } = toRefs(data);

  /** 查询资产卡片列表 */
  function getList() {
    loading.value = true;
    listCard(queryParams.value).then((response) => {
      cardList.value = response.rows;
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
      assetCode: null,
      assetName: null,
      specModel: null,
      unit: null,
      categoryId: null,
      categoryName: null,
      useDeptId: null,
      useDeptName: null,
      useUserId: null,
      useUserName: null,
      storageLocation: null,
      status: null,
      remark: null,
      createBy: null,
      createTime: null,
      updateBy: null,
      updateTime: null,
      delFlag: null,
    };
    proxy.resetForm('cardRef');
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
      path: '/asset/card-create',
    });
  }

  /** 修改按钮操作 */
  function handleUpdate(row) {
    const _guid = row.guid || ids.value;
    proxy.$router.push({
      path: '/asset/card-update/' + _guid,
    });
  }

  /** 提交按钮 */
  function submitForm() {
    proxy.$refs['cardRef'].validate((valid) => {
      if (valid) {
        if (form.value.guid != null) {
          updateCard(form.value).then(() => {
            proxy.$modal.msgSuccess('修改成功');
            open.value = false;
            getList();
          });
        } else {
          addCard(form.value).then(() => {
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
      .confirm('是否确认删除资产卡片编号为"' + _guids + '"的数据项？')
      .then(function () {
        return delCard(_guids);
      })
      .then(() => {
        getList();
        proxy.$modal.msgSuccess('删除成功');
      })
      .catch(() => {});
  }

  /** 详情按钮操作 */
  function handleViewData(row) {
    proxy.$router.push({
      path: '/asset/card-view/' + row.guid,
    });
  }

  /** 导出按钮操作 */
  function handleExport() {
    proxy.download(
      'asset/card/export',
      {
        ...queryParams.value,
      },
      `card_${new Date().getTime()}.xlsx`
    );
  }
  /** 生成序号 */
  function indexMethod(index) {
    return (queryParams.value.pageNum - 1) * queryParams.value.pageSize + index + 1;
  }
  getList();
</script>
