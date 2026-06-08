import { createWebHistory, createRouter } from 'vue-router'
/* Layout */
import Layout from '@/layout'

/**
 * Note: 璺敱閰嶇疆椤?
 *
 * hidden: true                     // 褰撹缃?true 鐨勬椂鍊欒璺敱涓嶄細鍐嶄晶杈规爮鍑虹幇 濡?01锛宭ogin绛夐〉闈紝鎴栬€呭涓€浜涚紪杈戦〉闈?edit/1
 * alwaysShow: true                 // 褰撲綘涓€涓矾鐢变笅闈㈢殑 children 澹版槑鐨勮矾鐢卞ぇ浜?涓椂锛岃嚜鍔ㄤ細鍙樻垚宓屽鐨勬ā寮?-濡傜粍浠堕〉闈?
 *                                  // 鍙湁涓€涓椂锛屼細灏嗛偅涓瓙璺敱褰撳仛鏍硅矾鐢辨樉绀哄湪渚ц竟鏍?-濡傚紩瀵奸〉闈?
 *                                  // 鑻ヤ綘鎯充笉绠¤矾鐢变笅闈㈢殑 children 澹版槑鐨勪釜鏁伴兘鏄剧ず浣犵殑鏍硅矾鐢?
 *                                  // 浣犲彲浠ヨ缃?alwaysShow: true锛岃繖鏍峰畠灏变細蹇界暐涔嬪墠瀹氫箟鐨勮鍒欙紝涓€鐩存樉绀烘牴璺敱
 * redirect: noRedirect             // 褰撹缃?noRedirect 鐨勬椂鍊欒璺敱鍦ㄩ潰鍖呭睉瀵艰埅涓笉鍙鐐瑰嚮
 * name:'router-name'               // 璁惧畾璺敱鐨勫悕瀛楋紝涓€瀹氳濉啓涓嶇劧浣跨敤<keep-alive>鏃朵細鍑虹幇鍚勭闂
 * query: '{"id": 1, "name": "ry"}' // 璁块棶璺敱鐨勯粯璁や紶閫掑弬鏁?
 * roles: ['admin', 'common']       // 璁块棶璺敱鐨勮鑹叉潈闄?
 * permissions: ['a:a:a', 'b:b:b']  // 璁块棶璺敱鐨勮彍鍗曟潈闄?
 * meta : {
    noCache: true                   // 濡傛灉璁剧疆涓簍rue锛屽垯涓嶄細琚?<keep-alive> 缂撳瓨(榛樿 false)
    title: 'title'                  // 璁剧疆璇ヨ矾鐢卞湪渚ц竟鏍忓拰闈㈠寘灞戜腑灞曠ず鐨勫悕瀛?
    icon: 'svg-name'                // 璁剧疆璇ヨ矾鐢辩殑鍥炬爣锛屽搴旇矾寰剆rc/assets/icons/svg
    breadcrumb: false               // 濡傛灉璁剧疆涓篺alse锛屽垯涓嶄細鍦╞readcrumb闈㈠寘灞戜腑鏄剧ず
    activeMenu: '/system/user'      // 褰撹矾鐢辫缃簡璇ュ睘鎬э紝鍒欎細楂樹寒鐩稿搴旂殑渚ц竟鏍忋€?
  }
 */

// 鍏叡璺敱
export const constantRoutes = [
  {
    path: '/redirect',
    component: Layout,
    hidden: true,
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@/views/redirect/index.vue')
      }
    ]
  },
  {
    path: '/login',
    component: () => import('@/views/login'),
    hidden: true
  },
  {
    path: '/register',
    component: () => import('@/views/register'),
    hidden: true
  },
  {
    path: "/:pathMatch(.*)*",
    component: () => import('@/views/error/404'),
    hidden: true
  },
  {
    path: '/401',
    component: () => import('@/views/error/401'),
    hidden: true
  },
  {
    path: '',
    component: Layout,
    redirect: '/index',
    children: [
      {
        path: '/index',
        component: () => import('@/views/index'),
        name: 'Index',
        meta: { title: '棣栭〉', icon: 'dashboard', affix: true }
      }
    ]
  },
  {
    path: '/lock',
    component: () => import('@/views/lock'),
    hidden: true,
    meta: { title: '閿佸畾灞忓箷' }
  },
  {
    path: '/user',
    component: Layout,
    hidden: true,
    redirect: 'noredirect',
    children: [
      {
        path: 'profile/:activeTab?',
        component: () => import('@/views/system/user/profile/index'),
        name: 'Profile',
        meta: { title: '涓汉涓績', icon: 'user' }
      }
    ]
  },
]

// 鍔ㄦ€佽矾鐢憋紝鍩轰簬鐢ㄦ埛鏉冮檺鍔ㄦ€佸幓鍔犺浇
export const dynamicRoutes = [
  {
    path: '/system/user-auth',
    component: Layout,
    hidden: true,
    permissions: ['system:user:edit'],
    children: [
      {
        path: 'role/:userId(\\d+)',
        component: () => import('@/views/system/user/authRole'),
        name: 'AuthRole',
        meta: { title: '鍒嗛厤瑙掕壊', activeMenu: '/system/user' }
      }
    ]
  },
  {
    path: '/system/role-auth',
    component: Layout,
    hidden: true,
    permissions: ['system:role:edit'],
    children: [
      {
        path: 'user/:roleId(\\d+)',
        component: () => import('@/views/system/role/authUser'),
        name: 'AuthUser',
        meta: { title: '鍒嗛厤鐢ㄦ埛', activeMenu: '/system/role' }
      }
    ]
  },
  {
    path: '/system/dict-data',
    component: Layout,
    hidden: true,
    permissions: ['system:dict:list'],
    children: [
      {
        path: 'index/:dictId(\\d+)',
        component: () => import('@/views/system/dict/data'),
        name: 'Data',
        meta: { title: '瀛楀吀鏁版嵁', activeMenu: '/system/dict' }
      }
    ]
  },
  {
    path: '/monitor/job-log',
    component: Layout,
    hidden: true,
    permissions: ['monitor:job:list'],
    children: [
      {
        path: 'index/:jobId(\\d+)',
        component: () => import('@/views/monitor/job/log'),
        name: 'JobLog',
        meta: { title: '璋冨害鏃ュ織', activeMenu: '/monitor/job' }
      }
    ]
  },
  {
    path: '/tool/gen-edit',
    component: Layout,
    hidden: true,
    permissions: ['tool:gen:edit'],
    children: [
      {
        path: 'index/:tableId(\\d+)',
        component: () => import('@/views/tool/gen/editTable'),
        name: 'GenEdit',
        meta: { title: '淇敼鐢熸垚閰嶇疆', activeMenu: '/tool/gen' }
      }
    ]
  },
  {
    path: '/asset/apply-create',
    component: Layout,
    hidden: true,
    permissions: ['asset:apply:add'],
    children: [
      {
        path: '',
        component: () => import('@/views/asset/apply/ApplyCreate'),
        name: 'ApplyCreate',
        meta: { title: '鏂板璧勪骇鐢宠喘', activeMenu: '/asset/apply', noCache: true }
      }
    ]
  },
  {
    path: '/asset/apply-update',
    component: Layout,
    hidden: true,
    permissions: ['asset:apply:edit'],
    children: [
      {
        path: ':applyId(\\d+)',
        component: () => import('@/views/asset/apply/ApplyUpdate'),
        name: 'ApplyUpdate',
        meta: { title: '淇敼璧勪骇鐢宠喘', activeMenu: '/asset/apply', noCache: true }
      }
    ]
  },
  {
    path: '/asset/apply-view',
    component: Layout,
    hidden: true,
    permissions: ['asset:apply:query'],
    children: [
      {
        path: ':applyId(\\d+)',
        component: () => import('@/views/asset/apply/ApplyView'),
        name: 'ApplyView',
        meta: { title: '璧勪骇鐢宠喘璇︽儏', activeMenu: '/asset/apply', noCache: true }
      }
    ]
  },
  {
    path: '/asset/card-create',
    component: Layout,
    hidden: true,
    permissions: ['asset:card:add'],
    children: [
      {
        path: '',
        component: () => import('@/views/asset/card/CardCreate'),
        name: 'CardCreate',
        meta: { title: '鏂板璧勪骇鍗＄墖', activeMenu: '/asset/card', noCache: true }
      }
    ]
  },
  {
    path: '/asset/card-update',
    component: Layout,
    hidden: true,
    permissions: ['asset:card:edit'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/card/CardUpdate'),
        name: 'CardUpdate',
        meta: { title: '淇敼璧勪骇鍗＄墖', activeMenu: '/asset/card', noCache: true }
      }
    ]
  },
  {
    path: '/asset/card-view',
    component: Layout,
    hidden: true,
    permissions: ['asset:card:query'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/card/CardView'),
        name: 'CardView',
        meta: { title: '璧勪骇鍗＄墖璇︽儏', activeMenu: '/asset/card', noCache: true }
      }
    ]
  },
  {
    path: '/asset/provider-create',
    component: Layout,
    hidden: true,
    permissions: ['provider:provider:add'],
    children: [
      {
        path: '',
        component: () => import('@/views/asset/provider/ProviderCreate'),
        name: 'ProviderCreate',
        meta: { title: '新增供应商', activeMenu: '/asset/provider', noCache: true }
      }
    ]
  },
  {
    path: '/asset/provider-update',
    component: Layout,
    hidden: true,
    permissions: ['provider:provider:edit'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/provider/ProviderUpdate'),
        name: 'ProviderUpdate',
        meta: { title: '修改供应商', activeMenu: '/asset/provider', noCache: true }
      }
    ]
  },
  {
    path: '/asset/provider-view',
    component: Layout,
    hidden: true,
    permissions: ['provider:provider:query'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/provider/ProviderView'),
        name: 'ProviderView',
        meta: { title: '供应商详情', activeMenu: '/asset/provider', noCache: true }
      }
    ]
  },
  {
    path: '/asset/purchase-create',
    component: Layout,
    hidden: true,
    permissions: ['purchase:purchase:add'],
    children: [
      {
        path: '',
        component: () => import('@/views/asset/purchase/PurchaseCreate'),
        name: 'PurchaseCreate',
        meta: { title: '鏂板閲囪喘', activeMenu: '/asset/purchase', noCache: true }
      }
    ]
  },
  {
    path: '/asset/purchase-update',
    component: Layout,
    hidden: true,
    permissions: ['purchase:purchase:edit'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/purchase/PurchaseUpdate'),
        name: 'PurchaseUpdate',
        meta: { title: '淇敼閲囪喘', activeMenu: '/asset/purchase', noCache: true }
      }
    ]
  },
  {
    path: '/asset/purchase-view',
    component: Layout,
    hidden: true,
    permissions: ['purchase:purchase:query'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/purchase/PurchaseView'),
        name: 'PurchaseView',
        meta: { title: '閲囪喘璇︽儏', activeMenu: '/asset/purchase', noCache: true }
      }
    ]
  },
  {
    path: '/asset/inbound-create',
    component: Layout,
    hidden: true,
    permissions: ['asset:inbound:add'],
    children: [
      {
        path: '',
        component: () => import('@/views/asset/inbound/InboundCreate'),
        name: 'InboundCreate',
        meta: { title: '新增资产入库', activeMenu: '/asset/inbound', noCache: true }
      }
    ]
  },
  {
    path: '/asset/inbound-update',
    component: Layout,
    hidden: true,
    permissions: ['asset:inbound:edit'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/inbound/InboundUpdate'),
        name: 'InboundUpdate',
        meta: { title: '修改资产入库', activeMenu: '/asset/inbound', noCache: true }
      }
    ]
  },
  {
    path: '/asset/inbound-view',
    component: Layout,
    hidden: true,
    permissions: ['asset:inbound:query'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/inbound/InboundView'),
        name: 'InboundView',
        meta: { title: '资产入库详情', activeMenu: '/asset/inbound', noCache: true }
      }
    ]
  },
  {
    path: '/asset/transfer-create',
    component: Layout,
    hidden: true,
    permissions: ['asset:transfer:add'],
    children: [{ path: '', component: () => import('@/views/asset/transfer/TransferCreate'), name: 'TransferCreate', meta: { title: '新增资产调拨', activeMenu: '/asset/transfer', noCache: true } }]
  },
  {
    path: '/asset/transfer-update',
    component: Layout,
    hidden: true,
    permissions: ['asset:transfer:edit'],
    children: [{ path: ':guid(\\d+)', component: () => import('@/views/asset/transfer/TransferUpdate'), name: 'TransferUpdate', meta: { title: '修改资产调拨', activeMenu: '/asset/transfer', noCache: true } }]
  },
  {
    path: '/asset/transfer-view',
    component: Layout,
    hidden: true,
    permissions: ['asset:transfer:query'],
    children: [{ path: ':guid(\\d+)', component: () => import('@/views/asset/transfer/TransferView'), name: 'TransferView', meta: { title: '资产调拨详情', activeMenu: '/asset/transfer', noCache: true } }]
  },
  {
    path: '/asset/repair-create',
    component: Layout,
    hidden: true,
    permissions: ['asset:repair:add'],
    children: [{ path: '', component: () => import('@/views/asset/repair/RepairCreate'), name: 'RepairCreate', meta: { title: '新增资产维修', activeMenu: '/asset/repair', noCache: true } }]
  },
  {
    path: '/asset/repair-update',
    component: Layout,
    hidden: true,
    permissions: ['asset:repair:edit'],
    children: [{ path: ':guid(\\d+)', component: () => import('@/views/asset/repair/RepairUpdate'), name: 'RepairUpdate', meta: { title: '修改资产维修', activeMenu: '/asset/repair', noCache: true } }]
  },
  {
    path: '/asset/repair-view',
    component: Layout,
    hidden: true,
    permissions: ['asset:repair:query'],
    children: [{ path: ':guid(\\d+)', component: () => import('@/views/asset/repair/RepairView'), name: 'RepairView', meta: { title: '资产维修详情', activeMenu: '/asset/repair', noCache: true } }]
  },
  {
    path: '/asset/change-create',
    component: Layout,
    hidden: true,
    permissions: ['asset:change:add'],
    children: [{ path: '', component: () => import('@/views/asset/change/ChangeCreate'), name: 'ChangeCreate', meta: { title: '新增资产变更', activeMenu: '/asset/change', noCache: true } }]
  },
  {
    path: '/asset/change-update',
    component: Layout,
    hidden: true,
    permissions: ['asset:change:edit'],
    children: [{ path: ':guid(\\d+)', component: () => import('@/views/asset/change/ChangeUpdate'), name: 'ChangeUpdate', meta: { title: '修改资产变更', activeMenu: '/asset/change', noCache: true } }]
  },
  {
    path: '/asset/change-view',
    component: Layout,
    hidden: true,
    permissions: ['asset:change:query'],
    children: [{ path: ':guid(\\d+)', component: () => import('@/views/asset/change/ChangeView'), name: 'ChangeView', meta: { title: '资产变更详情', activeMenu: '/asset/change', noCache: true } }]
  },
  {
    path: '/asset/disposal-create',
    component: Layout,
    hidden: true,
    permissions: ['asset:disposal:add'],
    children: [{ path: '', component: () => import('@/views/asset/disposal/DisposalCreate'), name: 'DisposalCreate', meta: { title: '新增资产处置', activeMenu: '/asset/disposal', noCache: true } }]
  },
  {
    path: '/asset/disposal-update',
    component: Layout,
    hidden: true,
    permissions: ['asset:disposal:edit'],
    children: [{ path: ':guid(\\d+)', component: () => import('@/views/asset/disposal/DisposalUpdate'), name: 'DisposalUpdate', meta: { title: '修改资产处置', activeMenu: '/asset/disposal', noCache: true } }]
  },
  {
    path: '/asset/disposal-view',
    component: Layout,
    hidden: true,
    permissions: ['asset:disposal:query'],
    children: [{ path: ':guid(\\d+)', component: () => import('@/views/asset/disposal/DisposalView'), name: 'DisposalView', meta: { title: '资产处置详情', activeMenu: '/asset/disposal', noCache: true } }]
  },
  {
    path: '/asset/inventory-create',
    component: Layout,
    hidden: true,
    permissions: ['asset:inventory:add'],
    children: [{ path: '', component: () => import('@/views/asset/inventory/InventoryCreate'), name: 'InventoryCreate', meta: { title: '新增资产盘点', activeMenu: '/asset/inventory', noCache: true } }]
  },
  {
    path: '/asset/inventory-update',
    component: Layout,
    hidden: true,
    permissions: ['asset:inventory:edit'],
    children: [{ path: ':guid(\\d+)', component: () => import('@/views/asset/inventory/InventoryUpdate'), name: 'InventoryUpdate', meta: { title: '修改资产盘点', activeMenu: '/asset/inventory', noCache: true } }]
  },
  {
    path: '/asset/inventory-view',
    component: Layout,
    hidden: true,
    permissions: ['asset:inventory:query'],
    children: [{ path: ':guid(\\d+)', component: () => import('@/views/asset/inventory/InventoryView'), name: 'InventoryView', meta: { title: '资产盘点详情', activeMenu: '/asset/inventory', noCache: true } }]
  },
  {
    path: '/asset/receive-create',
    component: Layout,
    hidden: true,
    permissions: ['asset:receive:add'],
    children: [
      {
        path: '',
        component: () => import('@/views/asset/receive/ReceiveCreate'),
        name: 'ReceiveCreate',
        meta: { title: '鏂板璧勪骇棰嗙敤', activeMenu: '/asset/receive', noCache: true }
      }
    ]
  },
  {
    path: '/asset/receive-update',
    component: Layout,
    hidden: true,
    permissions: ['asset:receive:edit'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/receive/ReceiveUpdate'),
        name: 'ReceiveUpdate',
        meta: { title: '淇敼璧勪骇棰嗙敤', activeMenu: '/asset/receive', noCache: true }
      }
    ]
  },
  {
    path: '/asset/receive-view',
    component: Layout,
    hidden: true,
    permissions: ['asset:receive:query'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/receive/ReceiveView'),
        name: 'ReceiveView',
        meta: { title: '璧勪骇棰嗙敤璇︽儏', activeMenu: '/asset/receive', noCache: true }
      }
    ]
  },
  {
    path: '/asset/return-create',
    component: Layout,
    hidden: true,
    permissions: ['asset:return:add'],
    children: [
      {
        path: '',
        component: () => import('@/views/asset/return/ReturnCreate'),
        name: 'ReturnCreate',
        meta: { title: '鏂板璧勪骇褰掕繕', activeMenu: '/asset/return', noCache: true }
      }
    ]
  },
  {
    path: '/asset/return-update',
    component: Layout,
    hidden: true,
    permissions: ['asset:return:edit'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/return/ReturnUpdate'),
        name: 'ReturnUpdate',
        meta: { title: '淇敼璧勪骇褰掕繕', activeMenu: '/asset/return', noCache: true }
      }
    ]
  },
  {
    path: '/asset/return-view',
    component: Layout,
    hidden: true,
    permissions: ['asset:return:query'],
    children: [
      {
        path: ':guid(\\d+)',
        component: () => import('@/views/asset/return/ReturnView'),
        name: 'ReturnView',
        meta: { title: '璧勪骇褰掕繕璇︽儏', activeMenu: '/asset/return', noCache: true }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
})

export default router




