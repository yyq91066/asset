import request from '@/utils/request'

export function submitApplyFlow(applyId){
  return request({
    url: `/asset/requisition/${applyId}/submit`,
    method: 'post',
  })
}
// 查询资产申购列表
export function listApply(query) {
  return request({
    url: '/asset/apply/list',
    method: 'get',
    params: query
  })
}

// 查询资产申购详细
export function getApply(applyId) {
  return request({
    url: '/asset/apply/' + applyId,
    method: 'get'
  })
}

// 新增资产申购
export function addApply(data) {
  return request({
    url: '/asset/apply',
    method: 'post',
    data: data
  })
}

// 修改资产申购
export function updateApply(data) {
  return request({
    url: '/asset/apply',
    method: 'put',
    data: data
  })
}

// 删除资产申购
export function delApply(applyId) {
  return request({
    url: '/asset/apply/' + applyId,
    method: 'delete'
  })
}
