import { createWebHistory, createRouter } from 'vue-router'
/* Layout */
import Layout from '@/layout'

/**
 * Note: 路由配置项
 *
 * hidden: true                     // 当设置 true 的时候该路由不会再侧边栏出现 如 401，login 等页面，或者如一些编辑页面 edit/1
 * alwaysShow: true                 // 当你一个路由下面的 children 声明的路由大于 1 个时，自动会变成嵌套的模式
 *                                  // 只有一个时，会将那个子路由当做根路由显示在侧边栏
 *                                  // 若你想不管路由下面的 children 声明的个数都显示你的根路由
 *                                  // 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，一直显示根路由
 * redirect: noRedirect             // 当设置 noRedirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'               // 设定路由的名字，一定要填写不然使用 <keep-alive> 时会出现各种问题
 * query: '{"id": 1, "name": "ry"}' // 访问路由的默认传递参数
 * roles: ['admin', 'common']       // 访问路由的角色权限
 * permissions: ['a:a:a', 'b:b:b']  // 访问路由的菜单权限
 * meta : {
    noCache: true                   // 如果设置为 true，则不会被 <keep-alive> 缓存(默认 false)
    title: 'title'                  // 设置该路由在侧边栏和面包屑中展示的名字
    icon: 'svg-name'                // 设置该路由的图标，对应路径 src/assets/icons/svg
    breadcrumb: false               // 如果设置为 false，则不会在 breadcrumb 面包屑中显示
    activeMenu: '/system/user'      // 当路由设置了该属性，则会高亮相对应的侧边栏
  }
 */

// 公共路由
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
        meta: { title: '个人中心', icon: 'user' }
      }
    ]
  },
]

// 动态路由，基于用户权限动态去加载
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
        meta: { title: '分配角色', activeMenu: '/system/user' }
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
        meta: { title: '分配用户', activeMenu: '/system/role' }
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
        meta: { title: '修改生成配置', activeMenu: '/tool/gen' }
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
        meta: { title: '新增资产申购', activeMenu: '/asset/apply', noCache: true }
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
        meta: { title: '修改资产申购', activeMenu: '/asset/apply', noCache: true }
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
        meta: { title: '资产申购详情', activeMenu: '/asset/apply', noCache: true }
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
        meta: { title: '新增资产卡片', activeMenu: '/asset/card', noCache: true }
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
        meta: { title: '修改资产卡片', activeMenu: '/asset/card', noCache: true }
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
        meta: { title: '资产卡片详情', activeMenu: '/asset/card', noCache: true }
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
        meta: { title: '新增采购', activeMenu: '/asset/purchase', noCache: true }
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
        meta: { title: '修改采购', activeMenu: '/asset/purchase', noCache: true }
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
        meta: { title: '采购详情', activeMenu: '/asset/purchase', noCache: true }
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
        meta: { title: '新增资产领用', activeMenu: '/asset/receive', noCache: true }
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
        meta: { title: '修改资产领用', activeMenu: '/asset/receive', noCache: true }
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
        meta: { title: '资产领用详情', activeMenu: '/asset/receive', noCache: true }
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
        meta: { title: '新增资产归还', activeMenu: '/asset/return', noCache: true }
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
        meta: { title: '修改资产归还', activeMenu: '/asset/return', noCache: true }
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
        meta: { title: '资产归还详情', activeMenu: '/asset/return', noCache: true }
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




