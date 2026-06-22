// 修正拼写 + 修正包名
import {
    createRouter,
    createWebHistory, type RouteRecordRaw,
} from 'vue-router'

// 1. 定义路由规则
const routes: RouteRecordRaw[] = [
    {
        path: '/',
        redirect: '/login' // 自动跳转到登录地址
    },
    {
        path: '/register',
        name: 'Register',
        component: () => import('../components/Register.vue'),
        meta: { transitionName: 'flip-card' } // 标记动画类型
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('../components/Login.vue'),
        meta: { transitionName: 'page-fade-slide' } // 标记动画类型
    }
]

// 2. 创建router实例（补上这一段，才能有变量router）
const router = createRouter({
    history: createWebHistory(),
    routes
})

// 3. 默认导出
export default router