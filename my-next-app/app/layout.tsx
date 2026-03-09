import Link from "next/link";

export default function RootLayout({ children }: {children: React.ReactNode;}) {
  return(
    <html>
      <body>
        <nav>
          <Link href="/">HOME</Link>|{" "}
          <Link href="/about">ABOUT</Link>|{" "}
          <Link href="/blog">BLOG</Link>|{" "}
          <Link href="/contact">CONTACT</Link>|{" "}
          <Link href="/form">REGISTRATION FORM</Link>|{" "}
          <Link href="/dashboard">DASHBOARD</Link>
        </nav>
        <hr/>

        {children}<br/><br/>
        <footer>@ Madhu 2026</footer>
      </body>
    </html>
  )
}