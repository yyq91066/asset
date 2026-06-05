import request from '@/utils/request';

export function listCard(query) {
  return request({
    url: '/asset/card/getPageLIst',
    method: 'get',
    params: query,
  });
}

export function loadAddCard() {
  return request({
    url: '/asset/card/loadAdd',
    method: 'get',
  });
}

export function loadViewCard(guid) {
  return request({
    url: '/asset/card/loadView/' + guid,
    method: 'get',
  });
}

export function loadEditCard(guid) {
  return request({
    url: '/asset/card/loadEdit/' + guid,
    method: 'get',
  });
}

export function addCard(data) {
  return request({
    url: '/asset/card/insert',
    method: 'post',
    data: data,
  });
}

export function updateCard(data) {
  return request({
    url: '/asset/card/update',
    method: 'put',
    data: data,
  });
}

export function delCard(guid) {
  const isBatch = Array.isArray(guid);
  return request({
    url: `/asset/card/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid,
    method: 'delete',
  });
}
