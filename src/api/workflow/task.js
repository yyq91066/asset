import request from '@/utils/request'

// 查询我的待办列表
export function listTodoTask() {
    return request({
        url: '/workflow/task/todo',
        method: 'get'
    })
}