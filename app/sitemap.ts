import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      // Set NEXT_PUBLIC_SITE_URL for an absolute production sitemap URL.
      url: siteUrl ? new URL("/", siteUrl).toString() : "/",
    },
  ];
}
