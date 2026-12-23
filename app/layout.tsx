import "./globals.css";
import type { Metadata } from "next";
import { I18nProvider } from "@/lib/i18n";
import { MarksProvider } from "@/lib/marks";
import { NotifyProvider } from "@/lib/notify";
import SwipeNav from "@/components/SwipeNav";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BottomBar from "@/components/BottomBar";
import Cursor from "@/components/Cursor";
import { RoughDefs, Backdrop } from "@/components/art";

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0B1426" };
export const metadata: Metadata = {
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "揪式桌遊", statusBarStyle: "black-translucent" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" }, title: "揪式桌遊 JieShi Games", description: "桌遊資料庫、教學、揪團、擲骰、計分、語音主持" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Fredoka:wght@500;700&family=Chocolate+Classical+Sans&display=swap" rel="stylesheet" />
      </head>
      <body>
        <I18nProvider>
         <MarksProvider>
         <NotifyProvider>
         <SwipeNav />
          <RoughDefs />
          <Backdrop />
          <Cursor />
          <Nav />
          <main className="min-h-screen pb-20 pt-20 lg:pb-0 lg:pt-24">{children}</main>
          <Footer />
          <BottomBar />
        </NotifyProvider>
        </MarksProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
