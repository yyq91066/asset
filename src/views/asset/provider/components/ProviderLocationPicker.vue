<template>
  <el-dialog
    title="地图选址"
    v-model="dialogVisible"
    width="860px"
    append-to-body
    class="provider-location-dialog"
    @opened="initProviderMap"
  >
    <div class="map-search">
      <el-input
        v-model="mapKeyword"
        placeholder="请输入定位地址"
        clearable
        @keyup.enter="searchMapAddress"
      />
      <el-button
        type="primary"
        icon="Search"
        @click="searchMapAddress"
      >
        定位
      </el-button>
    </div>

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

    <el-form
      label-width="90px"
      class="location-form"
    >
      <el-form-item label="详细地址">
        <el-input
          v-model="selectedAddress"
          placeholder="请在地图上点击，或输入地址后定位"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button
        type="primary"
        @click="confirmAddress"
      >
        确定
      </el-button>
      <el-button @click="dialogVisible = false">取消</el-button>
    </template>
  </el-dialog>
</template>

<script setup name="ProviderLocationPicker">
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    address: {
      type: String,
      default: '',
    },
  });

  const emit = defineEmits(['update:modelValue', 'update:address', 'change']);

  const dialogVisible = computed({
    get: () => props.modelValue,
    set: (value) => emit('update:modelValue', value),
  });

  const mapRef = ref(null);
  const mapTip = ref('');
  const mapKeyword = ref('');
  const selectedAddress = ref('');
  let providerMap = null;
  let providerMarker = null;
  let providerGeocoder = null;

  watch(
    () => props.modelValue,
    (visible) => {
      if (visible) {
        selectedAddress.value = props.address || '';
        mapKeyword.value = props.address || '';
        mapTip.value = '';
      }
    }
  );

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

          providerMap.resize();
          if (mapKeyword.value) {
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
        selectedAddress.value = result.regeocode.formattedAddress;
        mapKeyword.value = selectedAddress.value;
      }
    });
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
        selectedAddress.value = geocode.formattedAddress || mapKeyword.value;
        setMapPoint(location);
        mapTip.value = '';
      } else {
        mapTip.value = '没有找到这个地址';
      }
    });
  }

  function confirmAddress() {
    emit('update:address', selectedAddress.value);
    emit('change', selectedAddress.value);
    dialogVisible.value = false;
  }

  onBeforeUnmount(() => {
    if (providerMap) {
      providerMap.destroy();
      providerMap = null;
      providerMarker = null;
      providerGeocoder = null;
    }
  });
</script>

<style scoped>
  .map-search {
    display: flex;
    width: 100%;
    gap: 8px;
    margin-bottom: 12px;
  }

  .map-box {
    position: relative;
    height: 360px;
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

  .location-form {
    margin-top: 16px;
  }

  @media (max-width: 768px) {
    .provider-location-dialog :deep(.el-dialog) {
      width: 94vw !important;
    }

    .map-box {
      height: 300px;
    }
  }
</style>
