import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.alsc.com";

  const routes = [
    "",
    "/about",
    "/manufacturing",
    "/products",
    "/industries",
    "/infrastructure",
    "/quality",
    "/sustainability",
    "/careers",
    "/news",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}