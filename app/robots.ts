import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: "https://saifurrehman-one.vercel.app/sitemap.xml",
    host: "https://saifurrehman-one.vercel.app",
  };
}
