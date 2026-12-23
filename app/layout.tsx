import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { DATA } from "../data/content";
import "./globals.css";

const siteUrl = "https://saifurrehman-one.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saif ur Rehman | Full-Stack Developer & Digital Strategist",
    template: "%s | Saif ur Rehman",
  },
  description: "Saif ur Rehman is a Full-Stack Developer and Digital Strategist in Pakistan, building modern web applications, digital products, and online communities.",
  applicationName: "Saif ur Rehman Portfolio",
  authors: [{ name: "Saif ur Rehman", url: siteUrl }],
  creator: "Saif ur Rehman",
  publisher: "Saif ur Rehman",
  category: "technology",
  alternates: { canonical: "/" },
  keywords: [
    "Saif ur Rehman", "Full-Stack Developer Pakistan", "Next.js Developer",
    "React Developer", "Web Developer Karachi", "Digital Strategist",
    "RaiLoversPK", "Swaad Cafe", "Next.js portfolio",
  ],
  appleWebApp: { title: "Saif ur Rehman", statusBarStyle: "black-translucent", capable: true },
  openGraph: {
    title: "Saif ur Rehman | Full-Stack Developer & Digital Strategist",
    description: "Explore Saif ur Rehman's selected projects, development experience, and digital work.",
    url: siteUrl,
    siteName: "Saif ur Rehman Portfolio",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Saif ur Rehman — Full-Stack Developer & Digital Strategist" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saif ur Rehman | Full-Stack Developer & Digital Strategist",
    description: "Selected projects, professional experience, and digital work by Saif ur Rehman.",
    images: ["/opengraph-image"],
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

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DATA.name,
  url: siteUrl,
  image: `${siteUrl}/profile.jpg`,
  jobTitle: DATA.role,
  email: DATA.contact.email,
  sameAs: [DATA.contact.github, DATA.contact.linkedin, "https://therails.pk"],
  knowsAbout: ["Full-stack web development", "Next.js", "React", "Node.js", "Digital strategy", "YouTube SEO"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Saif ur Rehman Portfolio",
  url: siteUrl,
  author: { "@type": "Person", name: DATA.name },
};

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#030712]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
