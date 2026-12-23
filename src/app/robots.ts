import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/design-preview",
      },
    ],
    sitemap: "https://dineshportfolio-eta.vercel.app/sitemap.xml",
  };
}
