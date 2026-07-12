

import "./globals.css";
import { JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";

const jetbrainsMono = JetBrains_Mono({subsets:['latin'],variable:'--font-mono'});


export default function RootLayout({
  children,
  home,
  nav,
}: {
  children: React.ReactNode;
  home: React.ReactNode;
  nav: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-mono", jetbrainsMono.variable)}>
      <body>
        {children}
        {/* {home}
        {nav} */}
      </body>
    </html>
  );
}
