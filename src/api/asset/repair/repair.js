import request from '@/utils/request.js'
export function listRepair(query) { return request({ url: '/asset/repair/getPageList', method: 'get', params: query }) }
export function loadAddRepair() { return request({ url: '/asset/repair/loadAdd', method: 'get' }) }
export function loadViewRepair(guid) { return request({ url: '/asset/repair/loadView/' + guid, method: 'get' }) }
export function loadEditRepair(guid) { return request({ url: '/asset/repair/loadEdit/' + guid, method: 'get' }) }
export function addRepair(data) { return request({ url: '/asset/repair/insert', method: 'post', data }) }
export function updateRepair(data) { return request({ url: '/asset/repair/update', method: 'post', data }) }
export function delRepair(guid) { const isBatch = Array.isArray(guid); return request({ url: `/asset/repair/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid, method: 'post' }) }
