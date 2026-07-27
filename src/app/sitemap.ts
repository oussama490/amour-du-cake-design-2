import type { MetadataRoute } from "next";
import { cakes } from "@/data/cakes";
import { indexableRoutes, siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = indexableRoutes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    lastModified,
    changeFrequency: route === "/" ? "monthly" : "yearly",
    priority: route === "/" ? 1 : 0.7,
  }));

  const creationPages: MetadataRoute.Sitemap = cakes.map((cake) => ({
    url: new URL(`/creations/${cake.slug}`, siteUrl).toString(),
    lastModified,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...creationPages];
}
