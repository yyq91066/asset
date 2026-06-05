import request from '@/utils/request';

export function listPurchase(query) {
  return request({
    url: '/purchase/purchase/getPageLIst',
    method: 'get',
    params: query,
  });
}

export function loadAddPurchase() {
  return request({
    url: '/purchase/purchase/loadAdd',
    method: 'get',
  });
}

export function loadViewPurchase(guid) {
  return request({
    url: '/purchase/purchase/loadView/' + guid,
    method: 'get',
  });
}

export function loadEditPurchase(guid) {
  return request({
    url: '/purchase/purchase/loadEdit/' + guid,
    method: 'get',
  });
}

export function addPurchase(data) {
  return request({
    url: '/purchase/purchase/insert',
    method: 'post',
    data: data,
  });
}

export function updatePurchase(data) {
  return request({
    url: '/purchase/purchase/update',
    method: 'put',
    data: data,
  });
}

export function delPurchase(guid) {
  const isBatch = Array.isArray(guid);
  return request({
    url: `/purchase/purchase/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid,
    method: 'delete',
  });
}
