"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { Bell, House, ShoppingCart } from "lucide-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({ children }) {
  const queryClient = new QueryClient();
  return (
    <html lang="en">
      <QueryClientProvider client={queryClient}>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <nav className="glass rounded-2xl mx-4 mt-6 mb-8 px-8 py-4 animate-fadeIn">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Image src="/logo.png" alt="logo" width={50} height={50} className="rounded-xl shadow-lg" />
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse-subtle"></div>
                  </div>
                  <Link href="/" className="text-2xl font-black bg-gradient-to-r from-white to-gray-100 bg-clip-text text-transparent hover:from-blue-400 hover:to-cyan-400 transition-all duration-300">
                    Kafka Shop
                  </Link>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-xl glass hover:bg-white/20 transition-all duration-300 cursor-pointer group">
                    <House className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="p-2 rounded-xl glass hover:bg-white/20 transition-all duration-300 cursor-pointer group relative">
                    <Bell className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                  </div>
                  <div className="p-2 rounded-xl glass hover:bg-white/20 transition-all duration-300 cursor-pointer group">
                    <ShoppingCart className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="relative">
                    <Image
                      src="/avatar.png"
                      alt="avatar"
                      width={40}
                      height={40}
                      className="rounded-full border-2 border-white/30 hover:border-white/60 transition-all duration-300 cursor-pointer hover:scale-105"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
                  </div>
                </div>
              </div>
            </nav>
            <main className="animate-slideIn">
              {children}
            </main>
          </div>
        </body>
      </QueryClientProvider>
    </html>
  );
}
