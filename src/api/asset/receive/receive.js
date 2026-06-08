import request from '@/utils/request'

export function listReceive(query) {
  return request({
    url: '/asset/receive/getPageList',
    method: 'get',
    params: query
  })
}

export function loadAddReceive() {
  return request({
    url: '/asset/receive/loadAdd',
    method: 'get'
  })
}

export function loadViewReceive(guid) {
  return request({
    url: '/asset/receive/loadView/' + guid,
    method: 'get'
  })
}

export function loadEditReceive(guid) {
  return request({
    url: '/asset/receive/loadEdit/' + guid,
    method: 'get'
  })
}

export function addReceive(data) {
  return request({
    url: '/asset/receive/insert',
    method: 'post',
    data
  })
}

export function updateReceive(data) {
  return request({
    url: '/asset/receive/update',
    method: 'post',
    data
  })
}

export function delReceive(guid) {
  const isBatch = Array.isArray(guid)
  return request({
    url: `/asset/receive/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid,
    method: 'post'
  })
}
