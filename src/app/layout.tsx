import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Next Spotify Auth",
  description: "Authenticate with Spotify using Next.js, NextAuth, and the Spotify Web API"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} bg-slate-900 text-slate-100`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

