import request from '@/utils/request.js'

// 查询供应商列表
export function listProvider(query) {
  return request({
    url: '/provider/provider/list',
    method: 'get',
    params: query
  })
}

// 查询供应商详细
export function getProvider(guid) {
  return request({
    url: '/provider/provider/' + guid,
    method: 'get'
  })
}

// 新增供应商
export function addProvider(data) {
  return request({
    url: '/provider/provider',
    method: 'post',
    data: data
  })
}

// 修改供应商
export function updateProvider(data) {
  return request({
    url: '/provider/provider',
    method: 'put',
    data: data
  })
}

// 删除供应商
export function delProvider(guid) {
  return request({
    url: '/provider/provider/' + guid,
    method: 'delete'
  })
}
