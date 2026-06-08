import request from '@/utils/request.js'

export function listInbound(query) {
  return request({ url: '/asset/inbound/getPageList', method: 'get', params: query })
}

export function loadAddInbound() {
  return request({ url: '/asset/inbound/loadAdd', method: 'get' })
}

export function loadViewInbound(guid) {
  return request({ url: '/asset/inbound/loadView/' + guid, method: 'get' })
}

export function loadEditInbound(guid) {
  return request({ url: '/asset/inbound/loadEdit/' + guid, method: 'get' })
}

export function addInbound(data) {
  return request({ url: '/asset/inbound/insert', method: 'post', data })
}

export function updateInbound(data) {
  return request({ url: '/asset/inbound/update', method: 'post', data })
}

export function delInbound(guid) {
  const isBatch = Array.isArray(guid)
  return request({ url: `/asset/inbound/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid, method: 'post' })
}