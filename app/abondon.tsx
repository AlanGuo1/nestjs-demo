
import Link from "next/link";
export default function RootLayout({
  children,
  home,
  nav
}: Readonly<{
  children: React.ReactNode;
  home: React.ReactNode;
  nav: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body >
        {home}
        {nav}
        <Link className="text-blue-500 block" href="/setting">setting</Link>
        {children}
      </body>
    </html>
  );
}
