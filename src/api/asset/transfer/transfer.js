import request from '@/utils/request.js'
export function listTransfer(query) { return request({ url: '/asset/transfer/getPageList', method: 'get', params: query }) }
export function loadAddTransfer() { return request({ url: '/asset/transfer/loadAdd', method: 'get' }) }
export function loadViewTransfer(guid) { return request({ url: '/asset/transfer/loadView/' + guid, method: 'get' }) }
export function loadEditTransfer(guid) { return request({ url: '/asset/transfer/loadEdit/' + guid, method: 'get' }) }
export function addTransfer(data) { return request({ url: '/asset/transfer/insert', method: 'post', data }) }
export function updateTransfer(data) { return request({ url: '/asset/transfer/update', method: 'post', data }) }
export function delTransfer(guid) { const isBatch = Array.isArray(guid); return request({ url: `/asset/transfer/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid, method: 'post' }) }
