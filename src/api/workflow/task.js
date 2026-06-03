import request from '@/utils/request'

// 查询我的待办列表
export function listTodoTask() {
    return request({
        url: '/workflow/task/todo',
        method: 'get'
    })
}
export function approveTask(taskId, data){
    return request({
        url: `/workflow/task/${taskId}/approve`,
        method: 'post',
        data: data
    })
}
export function rejectTask(taskId, data){
    return request({
        url: `/workflow/task/${taskId}/reject`,
        method: 'post',
        data: data
    })
}
export function listDoneTask(){
    return request({
        url: '/workflow/task/done',
        method: 'get'
    })
}
export function listStartProcess(){
    return request({
        url: '/workflow/task/start',
        method: 'get'
    })
}
