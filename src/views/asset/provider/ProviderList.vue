<template>
  <div class="app-container provider-page">
    <el-form
      :model="queryParams"
      ref="queryRef"
      :inline="true"
      v-show="showSearch"
      label-width="90px"
    >
      <el-form-item
        label="供应商名称"
        prop="providerName"
      >
        <el-input
          v-model="queryParams.providerName"
          placeholder="请输入供应商名称"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="供应商级别"
        prop="providerLevel"
      >
        <el-select
          v-model="queryParams.providerLevel"
          placeholder="请选择级别"
          clearable
          class="query-level"
        >
          <el-option
            label="A"
            value="A"
          />
          <el-option
            label="B"
            value="B"
          />
          <el-option
            label="C"
            value="C"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        label="联系人"
        prop="contactName"
      >
        <el-input
          v-model="queryParams.contactName"
          placeholder="请输入联系人"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item
        label="负责人"
        prop="principalName"
      >
        <el-input
          v-model="queryParams.principalName"
          placeholder="请输入负责人"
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
          v-hasPermi="['provider:provider:add']"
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
          v-hasPermi="['provider:provider:edit']"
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
          v-hasPermi="['provider:provider:remove']"
          >删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['provider:provider:export']"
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
      :data="providerList"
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
        width="50"
        :index="indexMethod"
      />
      <el-table-column
        label="供应商名称"
        align="center"
        prop="providerName"
        width="110"
      />
      <el-table-column
        label="供应商级别"
        align="center"
        prop="providerLevel"
        width="90"
      />
      <el-table-column
        label="联系人"
        align="center"
        prop="contactName"
      />
      <el-table-column
        label="联系电话"
        align="center"
        prop="contactPhone"
        width="110"
      />
      <el-table-column
        label="地址"
        align="center"
        prop="address"
        show-overflow-tooltip
        width="110"
      />
      <el-table-column
        label="备注"
        align="center"
        prop="remark"
        show-overflow-tooltip
      />
      <el-table-column
        label="负责人"
        align="center"
        prop="principalName"
      />
      <el-table-column
        label="创建时间"
        align="center"
        prop="createTime"
        width="160"
      >
        <template #default="scope">
          <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d} {h}:{i}') }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="创建人"
        align="center"
        prop="userName"
      />
      <el-table-column
        label="更新时间"
        align="center"
        prop="updateTime"
        width="160"
      >
        <template #default="scope">
          <span>{{ parseTime(scope.row.updateTime, '{y}-{m}-{d} {h}:{i}') }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
        width="210"
      >
        <template #default="scope">
          <el-button
            link
            type="primary"
            icon="View"
            @click="handleViewData(scope.row)"
            v-hasPermi="['provider:provider:query']"
            >详情</el-button
          >
          <el-button
            link
            type="primary"
            icon="Edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['provider:provider:edit']"
            >修改</el-button
          >
          <el-button
            link
            type="primary"
            icon="Delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['provider:provider:remove']"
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

    <provider-view-drawer ref="providerViewRef" />

    <el-dialog
      :title="title"
      v-model="open"
      width="980px"
      append-to-body
      class="provider-dialog"
      @opened="initProviderMap"
    >
      <el-form
        ref="providerRef"
        :model="form"
        :rules="rules"
        label-position="top"
      >
        <div class="section-title">基础信息</div>

        <el-row :gutter="32">
          <el-col
            :xs="24"
            :sm="12"
          >
            <el-form-item
              label="供应商名称"
              prop="providerName"
            >
              <el-input
                v-model="form.providerName"
                placeholder="例如：上海供应商"
              />
            </el-form-item>
          </el-col>
          <el-col
            :xs="24"
            :sm="12"
          >
            <el-form-item
              label="供应商级别"
              prop="providerLevel"
            >
              <el-select
                v-model="form.providerLevel"
                placeholder="请选择供应商级别"
                class="full-width"
              >
                <el-option
                  label="A"
                  value="A"
                />
                <el-option
                  label="B"
                  value="B"
                />
                <el-option
                  label="C"
                  value="C"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            :xs="24"
            :sm="12"
          >
            <el-form-item
              label="联系人姓名"
              prop="contactName"
            >
              <el-input
                v-model="form.contactName"
                placeholder="例如：李XX"
              />
            </el-form-item>
          </el-col>
          <el-col
            :xs="24"
            :sm="12"
          >
            <el-form-item
              label="负责人"
              prop="principalName"
            >
              <el-input
                v-model="form.principalName"
                placeholder="例如：李XX"
              />
            </el-form-item>
          </el-col>
          <el-col
            :xs="24"
            :sm="12"
          >
            <el-form-item
              label="联系电话"
              prop="contactPhone"
            >
              <el-input
                v-model="form.contactPhone"
                placeholder="例如：16666666666"
              />
            </el-form-item>
          </el-col>
          <el-col
            :xs="24"
            :sm="12"
          >
            <el-form-item
              label="地址"
              prop="address"
            >
              <el-input
                v-model="form.address"
                placeholder="例如：上海"
              />
            </el-form-item>
          </el-col>
          <el-col
            :xs="24"
            :sm="12"
          >
            <el-form-item
              label="备注"
              prop="remark"
            >
              <el-input
                v-model="form.remark"
                type="textarea"
                :rows="4"
                placeholder="可备注供应商提供什么产品"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <div class="location-title">地区定位</div>
        <el-row :gutter="32">
          <el-col
            :xs="24"
            :sm="14"
          >
            <el-form-item label="定位">
              <div class="map-search">
                <el-input
                  v-model="mapKeyword"
                  placeholder="请输入定位地址"
                  @keyup.enter="searchMapAddress"
                />
                <el-button
                  type="primary"
                  @click="searchMapAddress"
                  >定位</el-button
                >
              </div>
            </el-form-item>
            <div class="map-box">
              <div
                ref="mapRef"
                class="real-map"
              ></div>
              <div
                v-if="mapTip"
                class="map-tip"
              >
                {{ mapTip }}
              </div>
            </div>
            <el-form-item
              label="详细地址"
              class="detail-address"
            >
              <el-input
                v-model="form.address"
                placeholder="请输入详细地址"
              />
            </el-form-item>
          </el-col>
          <el-col
            :xs="24"
            :sm="10"
          >
            <el-form-item label="省/市/区">
              <div class="area-row">
                <el-select
                  v-model="area.province"
                  placeholder="省"
                  clearable
                  filterable
                  allow-create
                  default-first-option
                >
                  <el-option
                    label="上海市"
                    value="上海市"
                  />
                </el-select>
                <el-select
                  v-model="area.city"
                  placeholder="市"
                  clearable
                  filterable
                  allow-create
                  default-first-option
                >
                  <el-option
                    label="上海市"
                    value="上海市"
                  />
                </el-select>
                <el-select
                  v-model="area.district"
                  placeholder="区"
                  clearable
                  filterable
                  allow-create
                  default-first-option
                >
                  <el-option
                    label="黄浦区"
                    value="黄浦区"
                  />
                  <el-option
                    label="浦东新区"
                    value="浦东新区"
                  />
                  <el-option
                    label="徐汇区"
                    value="徐汇区"
                  />
                </el-select>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button
          type="primary"
          @click="submitForm"
          >保存</el-button
        >
        <el-button @click="cancel">取消</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="ProviderList">
  import { listProvider, delProvider, addProvider, updateProvider } from '@/api/asset/provider/provider';

  const { proxy } = getCurrentInstance();

  const providerList = ref([]);
  const open = ref(false);
  const loading = ref(false);
  const showSearch = ref(true);
  const ids = ref([]);
  const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref('');

  const queryParams = ref({
    pageNum: 1,
    pageSize: 10,
    providerName: undefined,
    providerLevel: undefined,
    contactName: undefined,
    principalName: undefined,
  });

  const form = ref({});
  const area = ref({ province: '', city: '', district: '' });
  const mapRef = ref(null);
  const mapTip = ref('');
  const mapKeyword = ref('');
  let providerMap = null;
  let providerMarker = null;
  let providerGeocoder = null;

  const rules = {
    providerName: [{ required: true, message: '请输入供应商名称', trigger: 'blur' }],
    providerLevel: [{ required: true, message: '请选择供应商级别', trigger: 'change' }],
  };

  function emptyForm() {
    return {
      guid: null,
      providerName: '',
      providerLevel: 'A',
      contactName: '',
      contactPhone: '',
      address: '',
      remark: '',
      principalName: '',
      principalId: null,
      contactId: null,
      status: 1,
    };
  }

  function loadAmap() {
    if (window.AMap) return Promise.resolve(window.AMap);

    const key = import.meta.env.VITE_AMAP_KEY;
    const securityCode = import.meta.env.VITE_AMAP_SECURITY_CODE;
    if (!key) return Promise.reject(new Error('请先配置 VITE_AMAP_KEY'));

    if (securityCode) {
      window._AMapSecurityConfig = { securityJsCode: securityCode };
    }

    return new Promise((resolve, reject) => {
      const oldScript = document.querySelector('script[data-amap-provider="asset-provider"]');
      if (oldScript) {
        oldScript.addEventListener('load', () => resolve(window.AMap));
        oldScript.addEventListener('error', reject);
        return;
      }

      const script = document.createElement('script');
      script.src = `https://webapi.amap.com/maps?v=2.0&key=${key}&plugin=AMap.Geocoder`;
      script.async = true;
      script.dataset.amapProvider = 'asset-provider';
      script.onload = () => resolve(window.AMap);
      script.onerror = () => reject(new Error('高德地图加载失败'));
      document.head.appendChild(script);
    });
  }

  function initProviderMap() {
    mapTip.value = '';
    nextTick(() => {
      loadAmap()
        .then((AMap) => {
          if (!mapRef.value) return;

          if (!providerMap) {
            providerMap = new AMap.Map(mapRef.value, {
              zoom: 13,
              center: [120.2917, 36.253],
            });
            providerGeocoder = new AMap.Geocoder();
            providerMap.on('click', (event) => setMapPoint(event.lnglat));
          }

          providerMap.setFitView();
          if (form.value.address) {
            mapKeyword.value = form.value.address;
            searchMapAddress();
          }
        })
        .catch((error) => {
          mapTip.value = error.message || '地图初始化失败';
        });
    });
  }

  function setMapPoint(lnglat) {
    if (!window.AMap || !providerMap) return;

    if (!providerMarker) {
      providerMarker = new window.AMap.Marker();
      providerMap.add(providerMarker);
    }
    providerMarker.setPosition(lnglat);
    providerMap.setCenter(lnglat);

    if (!providerGeocoder) return;
    providerGeocoder.getAddress(lnglat, (status, result) => {
      if (status === 'complete' && result.regeocode) {
        form.value.address = result.regeocode.formattedAddress;
        mapKeyword.value = form.value.address;
        setAreaByAddressComponent(result.regeocode.addressComponent);
      }
    });
  }

  function setAreaByAddressComponent(addressComponent) {
    if (!addressComponent) return;

    const city = Array.isArray(addressComponent.city) ? '' : addressComponent.city;
    area.value = {
      province: addressComponent.province || '',
      city: city || addressComponent.province || '',
      district: addressComponent.district || '',
    };
  }

  function searchMapAddress() {
    if (!mapKeyword.value) return;
    if (!providerGeocoder) {
      initProviderMap();
      return;
    }

    providerGeocoder.getLocation(mapKeyword.value, (status, result) => {
      const geocode = result && result.geocodes && result.geocodes[0];
      const location = geocode && geocode.location;
      if (status === 'complete' && location) {
        form.value.address = geocode.formattedAddress || mapKeyword.value;
        setAreaByAddressComponent(geocode.addressComponent);
        setMapPoint(location);
      } else {
        mapTip.value = '没有找到这个地址';
      }
    });
  }

  function getList() {
    loading.value = true;
    listProvider(queryParams.value).then((response) => {
      providerList.value = response.rows || [];
      total.value = response.total || 0;
      loading.value = false;
    });
  }

  function reset() {
    form.value = emptyForm();
    area.value = { province: '上海市', city: '上海市', district: '黄浦区' };
    mapKeyword.value = '';
    mapTip.value = '';
    proxy.resetForm('providerRef');
  }

  function cancel() {
    open.value = false;
    reset();
  }

  function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
  }

  function resetQuery() {
    proxy.resetForm('queryRef');
    handleQuery();
  }

  function handleSelectionChange(selection) {
    ids.value = selection.map((item) => item.guid);
    single.value = selection.length !== 1;
    multiple.value = selection.length === 0;
  }

  function handleAdd() {
    proxy.$router.push({
      path: '/asset/provider-create',
    });
  }

  function handleUpdate(row) {
    const guid = row.guid || ids.value[0];
    proxy.$router.push({
      path: '/asset/provider-update/' + guid,
    });
  }

  function submitForm() {
    proxy.$refs.providerRef.validate((valid) => {
      if (!valid) return;

      const request = form.value.guid ? updateProvider : addProvider;
      const successText = form.value.guid ? '修改成功' : '新增成功';

      request(form.value).then(() => {
        proxy.$modal.msgSuccess(successText);
        open.value = false;
        getList();
      });
    });
  }

  function handleDelete(row) {
    const guids = row.guid || ids.value;
    proxy.$modal
      .confirm('是否确认删除供应商编号为 "' + guids + '" 的数据项？')
      .then(() => {
        return delProvider(guids);
      })
      .then(() => {
        getList();
        proxy.$modal.msgSuccess('删除成功');
      })
      .catch(() => {});
  }

  function handleViewData(row) {
    proxy.$router.push({
      path: '/asset/provider-view/' + row.guid,
    });
  }

  function handleExport() {
    proxy.download('provider/provider/export', queryParams.value, `provider_${new Date().getTime()}.xlsx`);
  }

  function indexMethod(index) {
    return (queryParams.value.pageNum - 1) * queryParams.value.pageSize + index + 1;
  }

  onBeforeUnmount(() => {
    if (providerMap) {
      providerMap.destroy();
      providerMap = null;
      providerMarker = null;
      providerGeocoder = null;
    }
  });

  getList();
</script>

<style scoped>
  .query-level {
    width: 180px;
  }

  .full-width {
    width: 100%;
  }

  .provider-dialog :deep(.el-dialog__body) {
    max-height: 68vh;
    overflow-y: auto;
    padding: 14px 42px 0;
  }

  .provider-dialog :deep(.el-dialog__header) {
    padding: 24px 42px 10px;
    font-weight: 700;
  }

  .provider-dialog :deep(.el-form-item__label) {
    color: #333;
    font-weight: 500;
  }

  .section-title,
  .location-title {
    position: relative;
    margin: 12px 0 22px;
    padding-left: 14px;
    color: #1f2937;
    font-weight: 700;
  }

  .section-title::before,
  .location-title::before {
    content: '';
    position: absolute;
    left: 0;
    top: 4px;
    width: 4px;
    height: 16px;
    border-radius: 3px;
    background: #2f6df6;
  }

  .location-title {
    margin-top: 18px;
  }

  .area-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    width: 100%;
  }

  .map-search {
    display: flex;
    width: 100%;
    gap: 8px;
  }

  .map-box {
    position: relative;
    height: 158px;
    margin-bottom: 18px;
    overflow: hidden;
    border: 1px solid #e5e7eb;
    background: #f8fafc;
  }

  .real-map {
    width: 100%;
    height: 100%;
  }

  .map-tip {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #64748b;
    background: rgba(248, 250, 252, 0.92);
  }

  .detail-address {
    margin-bottom: 0;
  }

  @media (max-width: 768px) {
    .provider-dialog :deep(.el-dialog) {
      width: 94vw !important;
    }

    .provider-dialog :deep(.el-dialog__body) {
      padding: 12px 18px 0;
    }

    .area-row {
      grid-template-columns: 1fr;
    }
  }
</style>
