
import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";


import Header from "./components/header";
import Sidebar from "./components/sidebar";
import Link from "next/link";
import { navigationItems } from "./components/(data)/navigation";

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono-ui",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "An Nhien | Booking Dashboard",
  description: "Hotel room and booking operations dashboard",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex min-h-screen bg-background">
          <Sidebar />
        
          <div className="flex-1 flex flex-col min-w-0">
            <Header />
            <main className="p-3 sm:p-5 lg:p-7 flex-1 overflow-y-auto">
              {children}
            </main>
            <nav className="sticky bottom-0 z-20 grid grid-cols-4 border-t border-line bg-ink px-2 py-2 text-white lg:hidden">
              {navigationItems.filter((item) => item.href === '/' || item.href === '/rooms' || item.href === '/bookings' || item.href === '/guests').map(({ href, icon: Icon, label, mobileLabel }) => (
                <Link key={href} href={href} className="flex flex-col items-center gap-1 py-1 text-[8px]"><Icon size="sm" />{mobileLabel ?? label}</Link>
              ))}
            </nav>
          </div>
        </div>      
      </body>
    </html>
  );
}
