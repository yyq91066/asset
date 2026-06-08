import request from '@/utils/request'

export function listReturn(query) {
  return request({
    url: '/asset/return/getPageList',
    method: 'get',
    params: query
  })
}

export function loadAddReturn() {
  return request({
    url: '/asset/return/loadAdd',
    method: 'get'
  })
}

export function loadViewReturn(guid) {
  return request({
    url: '/asset/return/loadView/' + guid,
    method: 'get'
  })
}

export function loadEditReturn(guid) {
  return request({
    url: '/asset/return/loadEdit/' + guid,
    method: 'get'
  })
}

export function addReturn(data) {
  return request({
    url: '/asset/return/insert',
    method: 'post',
    data
  })
}

export function updateReturn(data) {
  return request({
    url: '/asset/return/update',
    method: 'post',
    data
  })
}

export function delReturn(guid) {
  const isBatch = Array.isArray(guid)
  return request({
    url: `/asset/return/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid,
    method: 'post'
  })
}