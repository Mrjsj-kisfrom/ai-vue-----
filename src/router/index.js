import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
import AuthLayout from '@/components/AuthLayout.vue'
import FrontendLayout from '@/components/FrontendLayout.vue'



// 后台路由配置
const backendRoutes = [
    {
        path: '/back',
        // 重定向路由
        redirect: '/back/dashboard',
        component: BackendLayout,
        children: [
            {
                path: 'dashboard',
                component: () => import('@/views/dashboard.vue'),
                meta: {
                    title: '数据分析',
                    icon: 'PieChart'

                }
            },
            {
                path: 'knowledge',
                component: () => import('@/views/knowledge.vue'),
                meta: {
                    title: '知识文章',
                    icon: 'ChatLineSquare'

                }
            },
            {
                path: 'consultation',
                component: () => import('@/views/consultation.vue'),
                meta: {
                    title: '咨询记录',
                    icon: 'Message'
                }
            },
            {
                path: 'emotional',
                component: () => import('@/views/emotional.vue'),
                meta: {
                    title: '情感分析',
                    icon: 'User'
                }
            }
        ]
    },
    {
        path: '/auth',
        component: AuthLayout,
        children: [
            {
                path: 'login',
                component: () => import('@/views/login.vue'),
                meta: {
                    title: '登录'
                }
            },
            {
                path: 'register',
                component: () => import('@/views/register.vue'),
                meta: {
                    title: '注册'
                }
            }
        ]
    }
]

// 前台路由配置
const frontendRoutes = [
    {
        path: '/',
        component: FrontendLayout,
        children: [
            {
                path: '',
                component: () => import('@/views/home.vue'),
            },
            {
                path: 'frantconsultation',
                component: () => import('@/views/frantconsultation.vue'),
            },
            {
                path: 'emotion-diary',
                component: () => import('@/views/emotionDiary.vue'),
            },
            {
                path: 'knowledge',
                component: () => import('@/views/frantendKnowledge.vue'),
            },
            {
                path: 'knowledge/article/:id',
                component: () => import('@/views/articleDetail.vue'),
                props: true
            }
        ]
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes: [...backendRoutes, ...frontendRoutes]
})



// 路由前置守卫
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token')
    // 当前用户是否登录
    if (token) {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'))
        // console.log(userInfo)
        // 检查userInfo是否存在
        if (!userInfo) {
            // 如果userInfo不存在，清除token并跳转到登录页
            localStorage.removeItem('token')
            localStorage.removeItem('userInfo')
            next('/auth/login')
            return
        }
        // 如果是后台用户
        if (userInfo.userType == 2) {
            if (to.path.startsWith('/back')) {
                next()
            } else {
                next('/back/dashboard')
            }
        } else if (userInfo.userType == 1) {
            // 用户端账号只能访问前台路由
            if (to.path.startsWith('/back') || to.path.startsWith('/auth')) {
                next('/')
            } else {
                next()
            }

        }

    } else {
        if (to.path.startsWith('/back')) {
            // 如果是访问后台页面，那么跳转登录页
            next('/auth/login')
        } else {
            next()
        }
    }
})


export default router