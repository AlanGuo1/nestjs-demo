'use client'
import { useActionState } from "react"
import { login } from '@/app/lib/login/actions';

const initialState = {
    message: ''
}

export default function Login() {
    const [state, formAction, isPending] = useActionState(login, initialState)

    return (
        <div>
            <h1>Login</h1>
            {
                isPending ? <div>loading...</div> : <div>{state.message}</div>
            }
            <div className="w-[300px] mx-auto mt-20">
                <form action={formAction} className="flex flex-col gap-2">
                    <input
                        className="border-2 border-gray-300 rounded-md p-2"
                        type="text"
                        name="username"
                        placeholder="用户名"
                    />
                    <input
                        className="border-2 border-gray-300 rounded-md p-2"
                        type="password"
                        name="password"
                        placeholder="密码"
                    />
                    <button
                        className="bg-blue-500 text-white p-2 rounded-md"
                        type="submit"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}