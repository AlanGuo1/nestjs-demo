import { NextRequest, NextResponse } from 'next/server'
import { locales, defaultLocale } from './app/dictionaries/index'
import Negotiator from 'negotiator' // 解析Accept-Language请求头，按权重q排序语言数组
import { match } from '@formatjs/intl-localematcher' // 客户端语言与项目支持语言做最优匹配

export default function proxy(req: NextRequest, res: NextResponse) {
    if (req.nextUrl.pathname === "/") {
        return NextResponse.next()
    }
    if (locales.some(locale => req.nextUrl.pathname.startsWith(`/${locale}`))) {
        return NextResponse.next()
    }
    // 1. 提取浏览器请求头里的语言偏好
    const languages = new Negotiator({
        headers: {
            'accept-language': req.headers.get('accept-language') || ''
        }
    }).languages()
    const language = match(languages, locales, defaultLocale)
    req.nextUrl.pathname = `/${language}${req.nextUrl.pathname}`

    console.log(languages)
    return NextResponse.redirect(req.nextUrl)
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|.well-known).*)',
    ],
}