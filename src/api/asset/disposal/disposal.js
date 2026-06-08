import request from '@/utils/request.js'
export function listDisposal(query) { return request({ url: '/asset/disposal/getPageList', method: 'get', params: query }) }
export function loadAddDisposal() { return request({ url: '/asset/disposal/loadAdd', method: 'get' }) }
export function loadViewDisposal(guid) { return request({ url: '/asset/disposal/loadView/' + guid, method: 'get' }) }
export function loadEditDisposal(guid) { return request({ url: '/asset/disposal/loadEdit/' + guid, method: 'get' }) }
export function addDisposal(data) { return request({ url: '/asset/disposal/insert', method: 'post', data }) }
export function updateDisposal(data) { return request({ url: '/asset/disposal/update', method: 'post', data }) }
export function delDisposal(guid) { const isBatch = Array.isArray(guid); return request({ url: `/asset/disposal/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid, method: 'post' }) }
