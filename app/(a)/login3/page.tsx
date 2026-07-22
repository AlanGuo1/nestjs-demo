'use client'
import { signIn, signUp } from "@/app/lib/auth-client";
import { github } from "better-auth";
import { useState } from 'react'

export default function Home() {
  // 注册表单状态
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  // 登录表单状态
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  // 状态提示
  const [msg, setMsg] = useState('');
  const [loginMsg, setLoginMsg] = useState('');

  // 注册异步函数
  const signUpHandler = async () => {
    setMsg('');
    try {
      // 调用前端注册接口
      const res = await signUp.email({
        name,
        email,
        password,
      })
      if (res.error) {
        setMsg(`注册失败：${res.error.message}`)
      } else {
        setMsg('注册成功！可前往登录');
        // 注册成功后可选：自动登录 / 跳转登录页
      }
    } catch (err) {
      setMsg('网络异常，注册请求出错')
    }
  }

  // 登录异步函数
  const signInHandler = async () => {
    setLoginMsg('');
    try {
      const res = await signIn.email({
        email: loginEmail,
        password: loginPassword,
        callbackURL: "http://localhost:3000/user"
      })
      if (res.error) {
        setLoginMsg(`登录失败：${res.error.message}`)
      } else {
        setLoginMsg('登录成功！');
      }
    } catch (err) {
      setLoginMsg('网络异常，登录请求出错')
    }
  }
  const githubLogin = async () => {
    const { data, error } = await signIn.social({
      provider: "github",
      callbackURL: "http://localhost:3000/user"
    })
    console.log(data, error)
  }

  return (
    <div style={{ padding: "40px", maxWidth: "400px" }}>
      <h2>用户注册</h2>

      <div style={{ margin: "12px 0" }}>
        <input
          placeholder="用户名"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
        />
      </div>

      <div style={{ margin: "12px 0" }}>
        <input
          placeholder="邮箱地址"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
        />
      </div>

      <div style={{ margin: "12px 0" }}>
        <input
          placeholder="密码"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
        />
      </div>

      <button
        onClick={signUpHandler}
        style={{ width: "100%", padding: "10px", cursor: "pointer" }}
      >
        提交注册
      </button>

      {/* 提示文字 */}
      {msg && <p style={{ marginTop: 12, color: msg.includes('失败') ? 'red' : 'green' }}>{msg}</p>}
      <hr />
      <h2>用户登录</h2>
      <button onClick={githubLogin}>github登录</button>
      <div style={{ margin: "12px 0" }}>
        <input
          placeholder="邮箱地址"
          type="email"
          value={loginEmail}
          onChange={(e) => setLoginEmail(e.target.value)}
          style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
        />
      </div>

      <div style={{ margin: "12px 0" }}>
        <input
          placeholder="密码"
          type="password"
          value={loginPassword}
          onChange={(e) => setLoginPassword(e.target.value)}
          style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
        />
      </div>

      <button
        onClick={signInHandler}
        style={{ width: "100%", padding: "10px", cursor: "pointer" }}
      >
        登录
      </button>

      {/* 登录提示 */}
      {loginMsg && <p style={{ marginTop: 12, color: loginMsg.includes('失败') || loginMsg.includes('错误') ? 'red' : 'green' }}>{loginMsg}</p>}
    </div>
  )
}