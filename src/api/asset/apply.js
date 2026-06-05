import request from '@/utils/request';

export function submitApplyFlow(applyId) {
  return request({
    url: `/asset/requisition/${applyId}/submit`,
    method: 'post',
  });
}

export function listApply(query) {
  return request({
    url: '/asset/apply/getPageLIst',
    method: 'get',
    params: query,
  });
}

export function loadAddApply() {
  return request({
    url: '/asset/apply/loadAdd',
    method: 'get',
  });
}

export function loadViewApply(applyId) {
  return request({
    url: '/asset/apply/loadView/' + applyId,
    method: 'get',
  });
}

export function loadEditApply(applyId) {
  return request({
    url: '/asset/apply/loadEdit/' + applyId,
    method: 'get',
  });
}

export function addApply(data) {
  return request({
    url: '/asset/apply/insert',
    method: 'post',
    data: data,
  });
}

export function updateApply(data) {
  return request({
    url: '/asset/apply/update',
    method: 'put',
    data: data,
  });
}

export function delApply(applyId) {
  const isBatch = Array.isArray(applyId);
  return request({
    url: `/asset/apply/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + applyId,
    method: 'delete',
  });
}
