import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import { useUserStore } from '@/store/modules/user'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

// 路由守卫（权限控制）
router.beforeEach((to, from, next) => {
    const userStore = useUserStore()
    const isLogin = userStore.isLogin

    // 未登录访问需登录页面，跳转登录
    if (!isLogin && to.path !== '/login') {
        next('/login')
        return
    }

    // 已登录用户检查角色权限
    if (isLogin && to.meta.role && to.meta.role !== userStore.role) {
        next(from.path || '/login') // 无权限跳回原页面
        return
    }

    next()
})

export default router