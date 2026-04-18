import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Merged Metadata for SEO and Favicons
export const metadata: Metadata = {
  title: "Digital Resume | Saif Ur Rehman",
  description: "Professional Portfolio of Saif Ur Rehman - Full-Stack Developer & Digital Strategist",
  // RealFaviconGenerator ki requirement:
  appleWebApp: {
    title: "Digital Resume",
    statusBarStyle: "default",
    capable: true,
  },
  // Manifest link karne ke liye:
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png" },
    ],
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#030712]">
        {children}
      </body>
    </html>
  );
}