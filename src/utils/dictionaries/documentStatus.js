export const documentStatusMap = {
    APPROVED : '审核通过',
    REJECTED : '审核未通过',
    DRAFT : '草稿',
    APPROVING : '审核中',

}

export function getdocumentStatusText(status) {
    return documentStatusMap[status] || status
}