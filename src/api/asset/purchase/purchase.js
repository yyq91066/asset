import request from '@/utils/request.js';

export function listPurchase(query) {
  return request({
    url: '/asset/purchase/getPageList',
    method: 'get',
    params: query,
  });
}
export function availableApplyList(query) {
  return request({
    url: '/asset/purchase/availableApplyList',
    method: 'get',
    params: query,
  });
}

export function loadAddPurchase() {
  return request({
    url: '/asset/purchase/loadAdd',
    method: 'get',
  });
}

export function loadViewPurchase(guid) {
  return request({
    url: '/asset/purchase/loadView/' + guid,
    method: 'get',
  });
}

export function loadEditPurchase(guid) {
  return request({
    url: '/asset/purchase/loadEdit/' + guid,
    method: 'get',
  });
}
export function listApplyItemToBePurchase(guid) {
  return request({
    url: '/asset/purchase/toBePurchasedApplyItemList',
    method: 'get',
    params: {
      applyId: guid,
    },
  });
}

export function addPurchase(data) {
  return request({
    url: '/asset/purchase/insert',
    method: 'post',
    data,
  });
}

export function updatePurchase(data) {
  return request({
    url: '/asset/purchase/update',
    method: 'post',
    data,
  });
}

export function delPurchase(guid) {
  const isBatch = Array.isArray(guid);
  return request({
    url: `/asset/purchase/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid,
    method: 'post',
  });
}

export function submitPurchaseFlow(guid) {
  return request({
    url: '/asset/purchase/submit',
    method: 'POST',
    params: {
      purchaseId: guid,
    },
  });
}
