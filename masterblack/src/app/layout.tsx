import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Masterblack - Band Management App",
  description: "Aplikasi manajemen band untuk Masterblack. Kelola anggota, lagu, jadwal latihan dan pertunjukan dengan mudah.",
  keywords: ["Masterblack", "Band", "Music", "Management", "Indonesia", "Band App"],
  authors: [{ name: "Masterblack Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Masterblack - Band Management App",
    description: "Aplikasi manajemen band modern untuk mengelola semua kebutuhan band Masterblack",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Masterblack - Band Management App",
    description: "Aplikasi manajemen band modern untuk mengelola semua kebutuhan band Masterblack",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
