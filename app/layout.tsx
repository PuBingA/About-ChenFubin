import type { Metadata } from "next";
import "./globals.css";
import { SiteChrome } from "./site-chrome";

export const metadata: Metadata = {
  title: "CHEN FUBIN · 技术与热爱",
  description: "CHEN FUBIN 的个人简历、动漫游戏音乐收藏与生活日志。",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body><SiteChrome>{children}</SiteChrome></body>
    </html>
  );
}
