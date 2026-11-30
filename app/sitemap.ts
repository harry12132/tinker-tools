import type { MetadataRoute } from "next";
import { categories, tools } from "@/lib/tools";

export const dynamic = "force-static";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tinker-tools-dev.web.app"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl },
    { url: `${siteUrl}/categories` },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/privacy` },
    { url: `${siteUrl}/terms` },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${siteUrl}/categories/${category.slug}`,
  }));

  const toolPages: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${siteUrl}/tools/${tool.slug}`,
  }));

  return [...staticPages, ...categoryPages, ...toolPages];
}
