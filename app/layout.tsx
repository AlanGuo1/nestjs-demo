

import "./globals.css";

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
    <html lang="en">
      <body>
        {children}
        {/* {home}
        {nav} */}
      </body>
    </html>
  );
}
