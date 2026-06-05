import request from '@/utils/request.js';

export function listProvider(query) {
  return request({
    url: '/provider/provider/getPageLIst',
    method: 'get',
    params: query,
  });
}

export function loadAddProvider() {
  return request({
    url: '/provider/provider/loadAdd',
    method: 'get',
  });
}

export function loadViewProvider(guid) {
  return request({
    url: '/provider/provider/loadView/' + guid,
    method: 'get',
  });
}

export function loadEditProvider(guid) {
  return request({
    url: '/provider/provider/loadEdit/' + guid,
    method: 'get',
  });
}

export function addProvider(data) {
  return request({
    url: '/provider/provider/insert',
    method: 'post',
    data: data,
  });
}

export function updateProvider(data) {
  return request({
    url: '/provider/provider/update',
    method: 'put',
    data: data,
  });
}

export function delProvider(guid) {
  const isBatch = Array.isArray(guid);
  return request({
    url: `/provider/provider/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid,
    method: 'delete',
  });
}
