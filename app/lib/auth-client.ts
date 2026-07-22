// 引入React端客户端创建工具
import { createAuthClient } from "better-auth/react"

// 初始化前端鉴权客户端实例
export const authClient = createAuthClient({
  // 后端服务根地址，必须和.env里的 BETTER_AUTH_URL 保持一致
  baseURL: "http://localhost:3000",
})

// 解构导出常用鉴权钩子与方法，页面组件可直接导入使用
export const { signIn, signUp, useSession } = authClient