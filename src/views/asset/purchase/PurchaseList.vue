<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryRef"
      :inline="true"
      v-show="showSearch"
      label-width="82px"
    >
      <el-form-item
        label="标题"
        prop="title"
      >
        <el-input
          v-model="queryParams.title"
          placeholder="请输入标题"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="申请单编号"
        prop="purchaseNo"
      >
        <el-input
          v-model="queryParams.purchaseNo"
          placeholder="请输入申请单编号"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="申请人"
        prop="userName"
      >
        <el-input
          v-model="queryParams.userName"
          placeholder="请输入申请人"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="文档状态"
        prop="status"
      >
        <el-select
          v-model="queryParams.status"
          placeholder="请选择状态"
          clearable
          class="status-select"
        >
          <el-option
            label="暂存"
            value="0"
          />
          <el-option
            label="发布"
            value="1"
          />
        </el-select>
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
      <el-col :span="1.5"
        ><el-button
          type="primary"
          plain
          icon="Plus"
          @click="handleAdd"
          v-hasPermi="['purchase:purchase:add']"
          >新增</el-button
        ></el-col
      >
      <el-col :span="1.5"
        ><el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['purchase:purchase:edit']"
          >修改</el-button
        ></el-col
      >
      <el-col :span="1.5"
        ><el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['purchase:purchase:remove']"
          >删除</el-button
        ></el-col
      >
      <el-col :span="1.5"
        ><el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['purchase:purchase:export']"
          >导出</el-button
        ></el-col
      >
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      />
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
        label="序号"
        type="index"
        width="70"
        align="center"
        :index="indexMethod"
      />
      <el-table-column
        label="标题"
        prop="title"
        min-width="220"
      >
        <template #default="scope"
          ><el-button
            link
            type="primary"
            @click="handleView(scope.row)"
            >{{ scope.row.title }}</el-button
          ></template
        >
      </el-table-column>
      <el-table-column
        label="申请单编号"
        prop="purchaseNo"
        width="150"
        align="center"
      />
      <el-table-column
        label="申请人"
        prop="userName"
        width="130"
        align="center"
      />
      <el-table-column
        label="申请日期"
        prop="applyTime"
        width="160"
        align="center"
      >
        <template #default="scope">{{ parseTime(scope.row.applyTime, '{y}-{m}-{d} {h}:{i}') }}</template>
      </el-table-column>
      <el-table-column
        label="文档状态"
        prop="status"
        width="100"
        align="center"
      >
        <template #default="scope"
          ><el-tag :type="String(scope.row.status) === '1' ? 'success' : 'info'">{{
            String(scope.row.status) === '1' ? '发布' : '暂存'
          }}</el-tag></template
        >
      </el-table-column>
      <el-table-column
        label="当前环节"
        prop="currentTaskName"
        width="120"
        align="center"
      >
        <template #default="scope">{{ scope.row.currentTaskName || (String(scope.row.status) === '1' ? '结束节点' : '起草节点') }}</template>
      </el-table-column>
      <el-table-column
        label="当前处理人"
        prop="currentAssigneeName"
        width="130"
        align="center"
      >
        <template #default="scope">{{ scope.row.currentAssigneeName || (String(scope.row.status) === '1' ? '<无>' : scope.row.userName) }}</template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        width="210"
        fixed="right"
      >
        <template #default="scope">
          <el-button
            link
            type="primary"
            icon="View"
            @click="handleView(scope.row)"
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
  </div>
</template>

<script setup name="PurchaseList">
  import { delPurchase, listPurchase } from '@/api/asset/purchase/purchase.js';

  const { proxy } = getCurrentInstance();
  const purchaseList = ref([]);
  const loading = ref(false);
  const showSearch = ref(true);
  const ids = ref([]);
  const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);

  const queryParams = reactive({ pageNum: 1, pageSize: 10, title: undefined, purchaseNo: undefined, userName: undefined, status: undefined });

  function getList() {
    loading.value = true;
    listPurchase(queryParams)
      .then((response) => {
        purchaseList.value = response.rows || [];
        total.value = response.total || 0;
      })
      .catch((error) => {
        proxy.$modal.msgError(error?.msg || '获取资产采购列表失败');
      })
      .finally(() => {
        loading.value = false;
      });
  }

  function handleQuery() {
    queryParams.pageNum = 1;
    getList();
  }
  function resetQuery() {
    proxy.resetForm('queryRef');
    handleQuery();
  }
  function handleSelectionChange(selection) {
    ids.value = selection.map((item) => item.guid);
    single.value = selection.length !== 1;
    multiple.value = !selection.length;
  }
  function handleAdd() {
    proxy.$router.push({ path: '/asset/purchase-create' });
  }
  function handleUpdate(row) {
    proxy.$router.push({ path: '/asset/purchase-update/' + (row.guid || ids.value[0]) });
  }
  function handleView(row) {
    proxy.$router.push({ path: '/asset/purchase-view/' + row.guid });
  }
  function handleDelete(row) {
    const guids = row.guid || ids.value;
    proxy.$modal
      .confirm('是否确认删除资产采购编号为 "' + guids + '" 的数据项？')
      .then(() => delPurchase(guids))
      .then(() => {
        getList();
        proxy.$modal.msgSuccess('删除成功');
      })
      .catch(() => {});
  }
  function handleExport() {
    proxy.download('asset/purchase/export', { ...queryParams }, `purchase_${new Date().getTime()}.xlsx`);
  }
  function indexMethod(index) {
    return (queryParams.pageNum - 1) * queryParams.pageSize + index + 1;
  }

  getList();
</script>

<style scoped>
  .status-select {
    width: 160px;
  }
</style>
