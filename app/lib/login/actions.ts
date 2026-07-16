// 导入zod校验库
import { z } from 'zod'

// 定义登录表单校验规则schema
const loginSchema = z.object({
    username: z.string().min(6, '用户名不能少于6位'),
    password: z.string().min(6, '密码不能少于6位')
})

// 服务端登录Action，useFormState标准签名：(prevState, formData) => state
export async function login(_prevState: { message: string }, formData: FormData) {
    console.log(_prevState)
    console.log(formData)
    const result = loginSchema.safeParse(Object.fromEntries(formData))
    if (!result.success) {
        return {
            message: result.error.message
        }
    }
    //   处理数据库操作
    return {
        message: '登录成功'
    }
}