import { getDictionary } from '@/app/dictionaries/index'
import SwitchI18n from './switchI18n'

export default async function Home({ params }: { params: Promise<{ lang: 'en' | 'zh' | 'ja' | 'ko' }> }) {
    const { lang } = await params
    const dictionary = await getDictionary(lang)

    return (
        <div>
            <h1>Home</h1>
            <SwitchI18n lang={lang} />
            <p>{dictionary.title}</p>
            <p>{dictionary.description}</p>
            <p>{dictionary.keywords}</p>
        </div>
    )
}