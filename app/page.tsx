"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter()
  const [user, setUser] = useState({ username: "", password: "" })

  const handleLogin = () => {
    console.log("登录:", user)
    fetch("api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
    }).then(res => res.json()).then(data => {
      if (data.code === 1) {
        router.push("/home")
      }
    })
  }

  return (
    <div className="flex flex-col items-center justify-start pt-50 h-screen gap-5">
      <Input
        style={{ width: "300px" }}
        type="text"
        placeholder="请输入用户名"
        value={user.username}
        onKeyDown={e => e.key === "Enter" && handleLogin()}
        onChange={e => setUser(prev => ({ ...prev, username: e.target.value }))}
      />
      <Input
        style={{ width: "300px" }}
        type="password"
        placeholder="请输入密码"
        value={user.password}
        onKeyDown={e => e.key === "Enter" && handleLogin()}
        onChange={e => setUser(prev => ({ ...prev, password: e.target.value }))}
      />
      <Button onClick={handleLogin}>登录</Button>
    </div>
  );
}
