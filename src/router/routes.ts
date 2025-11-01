import { RouteRecordRaw } from 'vue-router'
import MainLayout from '@/components/layout/MainLayout.vue'
import Login from '@/views/common/Login.vue'

// 路由规则（按模块划分）
const routes: RouteRecordRaw[] = [
    {
        path: '/login',
        name: 'Login',
        component: Login,
        meta: { hidden: true } // 不显示在菜单
    },
    // 老人端路由（嵌套在主布局中）
    {
        path: '/elderly',
        name: 'ElderlyLayout',
        component: MainLayout,
        meta: { role: 'elderly' }, // 角色限制
        children: [
            { path: 'home', name: 'ElderlyHome', component: () => import('@/views/elderly/Home.vue') },
            { path: 'health', name: 'ElderlyHealth', component: () => import('@/views/elderly/HealthInput.vue') },
            { path: 'reminder', name: 'ElderlyReminder', component: () => import('@/views/elderly/Reminder.vue') }
        ]
    },
    // 子女端路由
    {
        path: '/child',
        name: 'ChildLayout',
        component: MainLayout,
        meta: { role: 'child' },
        children: [
            { path: 'home', name: 'ChildHome', component: () => import('@/views/child/Home.vue') },
            { path: 'elderly-health', name: 'ChildElderlyHealth', component: () => import('@/views/child/ElderlyHealth.vue') }
        ]
    }
    // {
    //     path: '/system/console',
    //     name: 'SystemConsole',
    //     component: () => import('@/views/system/SystemConsole.vue'),
    //     meta: {
    //         title: '开发控制台',
    //         role: 'admin' // 仅前端A可见
    //     }
    // }
]


export default routes