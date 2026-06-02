export const processStatusMap = {
    RUNNING: '进行中',
    FINISHED: '已结束',
}

export function getProcessStatusText(status) {
    return processStatusMap[status] || status
}