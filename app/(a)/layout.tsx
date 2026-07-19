
import { Noto_Sans_SC, Inter } from "next/font/google"
import fontlocal from "next/font/local"
// import "./index.less"

const notoSansSC = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ['latin'],
  style: ["italic"],
  display: "swap"
});
const myFont = fontlocal({
  src: "../font/zydtt.ttf",
  display: "swap",
})
export default function GroupLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="f-w text-2xl">
    {/* <div className={myFont.className}> */}
    <div >
      {children}
    </div>
  </div>;
}
