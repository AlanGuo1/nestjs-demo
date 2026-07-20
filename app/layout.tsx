

import "./globals.css";
import { JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import Script from "next/script";
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '%s | 郭兴优选',
  description: '小满优选描述',
  keywords: ['小满优选', '优选'],
};


const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-mono", jetbrainsMono.variable)}>
      <head>
        {/* <Script id="VGUBHJMK5" strategy="beforeInteractive" src="https://unpkg.com/vue@3/dist/vue.global.js" /> */}
      </head>
      <body>
        <div id="app"></div>
        {children}
        {/* <Script strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
const {createApp} = Vue
createApp({
  template: '<h1>{{ message }}</h1>',
  setup() {
    return {
      message: 'Next.js + Vue.js'
    }
  }
}).mount('#app')`}} id='1234567890'>
        </Script> */}
      </body>
    </html>
  );
}
