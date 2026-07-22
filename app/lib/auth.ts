// 1. 导入核心依赖
import { betterAuth } from "better-auth"; // 主流轻量Next.js认证库，替代NextAuth.js
import { prismaAdapter } from "better-auth/adapters/prisma"; // Better-Auth对接Prisma的适配器
import { PrismaClient } from '@/src/generated/prisma/client' // Prisma生成的数据库客户端实例
import { PrismaPg } from '@prisma/adapter-pg' // Prisma适配pg驱动的适配器（针对PostgreSQL）
import { ProxyAgent, setGlobalDispatcher } from 'undici' // 代理支持，解决网络问题

// 配置全局代理（解决无法访问 GitHub 的问题）
if (process.env.HTTPS_PROXY) {
    setGlobalDispatcher(new ProxyAgent(process.env.HTTPS_PROXY))
}

// DEBUG: 确认环境变量是否加载
console.log("GITHUB_CLIENT_ID:", process.env.GITHUB_CLIENT_ID)
console.log("GITHUB_CLIENT_SECRET:", process.env.GITHUB_CLIENT_SECRET)

// 2. 读取.env里的数据库连接地址，创建Postgres底层连接适配器
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })

// 3. 实例化Prisma客户端，绑定上面的pg连接适配器
const prisma = new PrismaClient({ adapter })

// 4. 初始化Better-Auth认证实例并导出，项目全局可调用登录/注册/会话接口
export const auth = betterAuth({
    // 数据库配置：将Prisma客户端注入Better-Auth，指定数据库类型为PostgreSQL
    database: prismaAdapter(prisma, {
        provider: 'postgresql',
    }),
    // 开启 邮箱+密码 账号密码登录模式
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        }
    },
    // DEBUG: 确认环境变量是否加载
    logger: {
        level: "debug",
    },
})