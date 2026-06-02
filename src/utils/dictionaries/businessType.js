export const businessTypeMap = {
    ASSET_REQUISITION: '资产申购',
}

export function getbusinessTypeText(status) {
    return businessTypeMap[status] || status
}