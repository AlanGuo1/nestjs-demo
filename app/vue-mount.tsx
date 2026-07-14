"use client"

import { useEffect } from "react"
import Script from "next/script"

interface VueGlobal {
  createApp: (options: object) => { mount: (selector: string) => void }
}

export default function VueMount() {
  return (
    <>
      <Script
        src="https://unpkg.com/vue@3/dist/vue.global.js"
        strategy="afterInteractive"
        onLoad={() => {
          const Vue = (window as unknown as { Vue: VueGlobal }).Vue
          Vue.createApp({
            template: '<h1>{{ message }}</h1>',
            setup() {
              return { message: 'Next.js + Vue.js' }
            }
          }).mount('#app')
        }}
      />
      <div id="app" />
    </>
  )
}
