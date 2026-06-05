import request from '@/utils/request'

// 查询采购模块列表
export function listPurchase(query) {
  return request({
    url: '/purchase/purchase/list',
    method: 'get',
    params: query
  })
}

// 查询采购模块详细
export function getPurchase(guid) {
  return request({
    url: '/purchase/purchase/' + guid,
    method: 'get'
  })
}

// 新增采购模块
export function addPurchase(data) {
  return request({
    url: '/purchase/purchase',
    method: 'post',
    data: data
  })
}

// 修改采购模块
export function updatePurchase(data) {
  return request({
    url: '/purchase/purchase',
    method: 'put',
    data: data
  })
}

// 删除采购模块
export function delPurchase(guid) {
  return request({
    url: '/purchase/purchase/' + guid,
    method: 'delete'
  })
}
