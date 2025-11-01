import axios from 'axios'

// 创建axios实例
const request = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL, // 环境变量（后续配置）
    timeout: 5000
})

// 请求拦截器：添加token
request.interceptors.request.use(config => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

// 响应拦截器：统一错误处理
request.interceptors.response.use(
    res => res.data,
    err => {
        // 401登录失效：跳转登录页
        if (err.response?.status === 401) window.location.href = '/login'
        return Promise.reject(err)
    }
)

export default request