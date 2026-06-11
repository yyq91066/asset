<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryRef"
      :inline="true"
      v-show="showSearch"
      label-width="88px"
    >
      <el-form-item
        label="申购单号"
        prop="applyNo"
      >
        <el-input
          v-model="queryParams.applyNo"
          placeholder="请输入申购单编号"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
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
      <el-form-item
        label="申请人"
        prop="applyUser"
      >
        <el-input
          v-model="queryParams.applyUser"
          placeholder="请输入申请人"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="申请部门"
        prop="applyDept"
      >
        <el-input
          v-model="queryParams.applyDept"
          placeholder="请输入申请部门"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="申请日期"
        prop="applyDate"
      >
        <el-date-picker
          v-model="queryParams.applyDate"
          clearable
          type="date"
          value-format="YYYY-MM-DD"
          placeholder="请选择申请日期"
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
          v-hasPermi="['asset:apply:add']"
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
          v-hasPermi="['asset:apply:edit']"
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
          v-hasPermi="['asset:apply:remove']"
          >删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['asset:apply:export']"
          >导出</el-button
        >
      </el-col>
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      />
    </el-row>

    <el-table
      v-loading="loading"
      :data="applyList"
      @selection-change="handleSelectionChange"
      @cell-click="handleCellClick"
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
        align="center"
        :index="indexMethod"
      />
      <el-table-column
        label="标题"
        align="center"
        prop="title"
      />
      <el-table-column
        label="申购单编号"
        align="center"
        prop="applyNo"
      />
      <el-table-column
        label="申请人"
        align="center"
        prop="applyUser"
      />
      <el-table-column
        label="申请日期"
        align="center"
        prop="applyDate"
        width="180"
      >
        <template #default="scope">
          <span>{{ parseTime(scope.row.applyDate, '{y}-{m}-{d} {h}:{i}') }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="文档状态"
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
            @click.stop="handleDetail(scope.row)"
            v-hasPermi="['asset:apply:query']"
            >详情</el-button
          >
          <el-button
            link
            type="primary"
            icon="Edit"
            @click.stop="handleUpdate(scope.row)"
            v-hasPermi="['asset:apply:edit']"
            >修改</el-button
          >
          <el-button
            link
            type="primary"
            icon="Delete"
            @click.stop="handleDelete(scope.row)"
            v-hasPermi="['asset:apply:remove']"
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

<script setup name="ApplyList">
  import { listApply, delApply } from '@/api/asset/apply';
  import { documentStatusMap } from '@/utils/dictionaries/documentStatus.js';

  const { proxy } = getCurrentInstance();
  const router = useRouter();
  const route = useRoute();

  const applyList = ref([]);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
  const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);

  const data = reactive({
    queryParams: {
      pageNum: Number(route.query.pageNum) || 1,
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
      orderByColumn: 'applyDate',
      isAsc: 'descending',
    },
  });

  const { queryParams } = toRefs(data);

  function getList() {
    loading.value = true;
    listApply(queryParams.value).then((response) => {
      applyList.value = response.rows;
      applyList.value.map((item) => {
        item.status = documentStatusMap[item.status] || item.status;
      });
      total.value = response.total;
      loading.value = false;
    });
  }
  watch(
    () => route.query.t,
    () => {
      queryParams.value.pageNum = Number(route.query.pageNum) || 1;
      getList();
    },
  );

  function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
  }

  function resetQuery() {
    proxy.resetForm('queryRef');
    handleQuery();
  }

  function handleSelectionChange(selection) {
    ids.value = selection.map((item) => item.applyId);
    single.value = selection.length !== 1;
    multiple.value = !selection.length;
  }

  function handleAdd() {
    router.push({
      path: '/asset/apply-create',
      query: { pageNum: queryParams.value.pageNum },
    });
  }

  function handleUpdate(row) {
    const applyId = row.applyId || ids.value[0];
    router.push({
      path: '/asset/apply-update/' + applyId,
      query: { pageNum: queryParams.value.pageNum },
    });
  }

  function handleDetail(row) {
    router.push({
      path: '/asset/apply-view/' + row.applyId,
      query: {
        from: 'apply',
        pageNum: queryParams.value.pageNum,
      },
    });
  }

  function handleCellClick(row, column) {
    if (column.type === 'selection' || column.label === '操作') {
      return;
    }
    handleDetail(row);
  }

  function handleDelete(row) {
    const _applyIds = row.applyId || ids.value;
    proxy.$modal
      .confirm('是否确认删除资产申购编号为"' + _applyIds + '"的数据项？')
      .then(function () {
        return delApply(_applyIds);
      })
      .then(() => {
        getList();
        proxy.$modal.msgSuccess('删除成功');
      })
      .catch(() => {});
  }

  function handleExport() {
    proxy.download(
      'asset/apply/export',
      {
        ...queryParams.value,
      },
      `apply_${new Date().getTime()}.xlsx`,
    );
  }

  function indexMethod(index) {
    return (queryParams.value.pageNum - 1) * queryParams.value.pageSize + index + 1;
  }

  getList();
</script>
