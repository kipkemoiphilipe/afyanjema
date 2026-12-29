import type { MetadataRoute } from "next";

const siteUrl = "https://afyanjemaadventures.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about-us",
    "/adventures",
    "/tours",
    "/fitness-and-team-building",
    "/hire",
    "/contact-us",
  ].map((path) => ({ url: `${siteUrl}${path}` }));
}
