import { createWebHistory, createRouter } from 'vue-router'
/* Layout */
import Layout from '@/layout'

/**
 * Note: 路由配置项
 *
 * hidden: true                     // 当设置 true 的时候该路由不会再侧边栏出现 如401，login等页面，或者如一些编辑页面/edit/1
 * alwaysShow: true                 // 当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式--如组件页面
 *                                  // 只有一个时，会将那个子路由当做根路由显示在侧边栏--如引导页面
 *                                  // 若你想不管路由下面的 children 声明的个数都显示你的根路由
 *                                  // 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，一直显示根路由
 * redirect: noRedirect             // 当设置 noRedirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'               // 设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * query: '{"id": 1, "name": "ry"}' // 访问路由的默认传递参数
 * roles: ['admin', 'common']       // 访问路由的角色权限
 * permissions: ['a:a:a', 'b:b:b']  // 访问路由的菜单权限
 * meta : {
    noCache: true                   // 如果设置为true，则不会被 <keep-alive> 缓存(默认 false)
    title: 'title'                  // 设置该路由在侧边栏和面包屑中展示的名字
    icon: 'svg-name'                // 设置该路由的图标，对应路径src/assets/icons/svg
    breadcrumb: false               // 如果设置为false，则不会在breadcrumb面包屑中显示
    activeMenu: '/system/user'      // 当路由设置了该属性，则会高亮相对应的侧边栏。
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
        meta: { title: '首页', icon: 'dashboard', affix: true }
      }
    ]
  },
  {
    path: '/lock',
    component: () => import('@/views/lock'),
    hidden: true,
    meta: { title: '锁定屏幕' }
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
        meta: { title: '字典数据', activeMenu: '/system/dict' }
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
        meta: { title: '调度日志', activeMenu: '/monitor/job' }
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
