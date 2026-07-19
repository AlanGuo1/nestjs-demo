// 项目支持的语言列表：英/中/日/韩，as const锁定字面量类型
export const locales = ['en', 'zh', 'ja', 'ko'] as const
// 默认回退语言
export const defaultLocale = 'en' as const

// 翻译字典类型约束，强制所有语言json必须包含这三个字段
export type Dictionary = {
  title: string
  description: string
  keywords: string
}

// 异步加载对应语言翻译文件，TS强类型校验
export const getDictionary = async (
  locale: (typeof locales)[number]
): Promise<Dictionary> => {
  // 动态导入同目录下 {locale}.json 翻译文件，取默认导出
  return import(`./${locale}.json`).then(module => module.default)
}