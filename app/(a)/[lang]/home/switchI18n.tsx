'use client'
import { locales } from '@/app/dictionaries/index'
import { useRouter, usePathname } from 'next/navigation'

export default function SwitchI18n({ lang }: { lang: 'en' | 'zh' | 'ja' | 'ko' }) {
    const pathname = usePathname()
    const router = useRouter()

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLang = e.target.value
        // 替换路由前缀语言标识
        const newPath = pathname.replace(`/${lang}`, `/${newLang}`)
        router.replace(newPath)
    }

    return (
        <div>
            <h1>SwitchI18n</h1>
            <select value={lang} onChange={handleChange}>
                {locales.map(locale => (
                    <option key={locale} value={locale}>{locale}</option>
                ))}
            </select>
        </div>
    )
}