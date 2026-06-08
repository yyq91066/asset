import request from '@/utils/request.js'
export function listChange(query) { return request({ url: '/asset/change/getPageList', method: 'get', params: query }) }
export function loadAddChange() { return request({ url: '/asset/change/loadAdd', method: 'get' }) }
export function loadViewChange(guid) { return request({ url: '/asset/change/loadView/' + guid, method: 'get' }) }
export function loadEditChange(guid) { return request({ url: '/asset/change/loadEdit/' + guid, method: 'get' }) }
export function addChange(data) { return request({ url: '/asset/change/insert', method: 'post', data }) }
export function updateChange(data) { return request({ url: '/asset/change/update', method: 'post', data }) }
export function delChange(guid) { const isBatch = Array.isArray(guid); return request({ url: `/asset/change/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid, method: 'post' }) }
