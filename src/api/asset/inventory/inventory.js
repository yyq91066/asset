import request from '@/utils/request.js'
export function listInventory(query) { return request({ url: '/asset/inventory/getPageList', method: 'get', params: query }) }
export function loadAddInventory() { return request({ url: '/asset/inventory/loadAdd', method: 'get' }) }
export function loadViewInventory(guid) { return request({ url: '/asset/inventory/loadView/' + guid, method: 'get' }) }
export function loadEditInventory(guid) { return request({ url: '/asset/inventory/loadEdit/' + guid, method: 'get' }) }
export function addInventory(data) { return request({ url: '/asset/inventory/insert', method: 'post', data }) }
export function updateInventory(data) { return request({ url: '/asset/inventory/update', method: 'post', data }) }
export function delInventory(guid) { const isBatch = Array.isArray(guid); return request({ url: `/asset/inventory/${isBatch ? 'deleteBatch' : 'deleteOne'}/` + guid, method: 'post' }) }
