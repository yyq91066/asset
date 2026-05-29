import request from '@/utils/request'

// 查询资产卡片列表
export function listCard(query) {
  return request({
    url: '/asset/card/list',
    method: 'get',
    params: query
  })
}

// 查询资产卡片详细
export function getCard(guid) {
  return request({
    url: '/asset/card/' + guid,
    method: 'get'
  })
}

// 新增资产卡片
export function addCard(data) {
  return request({
    url: '/asset/card',
    method: 'post',
    data: data
  })
}

// 修改资产卡片
export function updateCard(data) {
  return request({
    url: '/asset/card',
    method: 'put',
    data: data
  })
}

// 删除资产卡片
export function delCard(guid) {
  return request({
    url: '/asset/card/' + guid,
    method: 'delete'
  })
}
