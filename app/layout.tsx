import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saif ur Rehman | Full-Stack Developer & Digital Strategist",
  description: "Explore the portfolio, selected projects, professional experience, skills and digital work of Saif ur Rehman.",
  applicationName: "Saif ur Rehman Portfolio",
  authors: [{ name: "Saif ur Rehman" }],
  creator: "Saif ur Rehman",
  appleWebApp: { title: "Saif ur Rehman", statusBarStyle: "black-translucent", capable: true },
  openGraph: {
    title: "Saif ur Rehman | Developer Portfolio",
    description: "Full-Stack Developer & Digital Strategist. Explore selected work and professional experience.",
    type: "website",
    images: [{ url: "/profile.jpg", width: 1200, height: 1200, alt: "Saif ur Rehman" }],
  },
  twitter: {
    card: "summary",
    title: "Saif ur Rehman | Developer Portfolio",
    description: "Full-Stack Developer & Digital Strategist.",
    images: ["/profile.jpg"],
  },
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/logo.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
  colorScheme: "dark",
};

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#030712]">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
