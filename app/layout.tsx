import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";  // 👈 import Link for navigation
import "./globals.css";

export const metadata: Metadata = {
  title: "v0 App",
  description: "Created with v0",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {/* 👇 simple nav bar */}
        <nav className="p-4 bg-gray-100 border-b flex gap-6">
          <Link href="/">Home</Link>
          <Link href="/baseurlupdate">API Settings</Link>
        </nav>

        <main className="p-6">{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
