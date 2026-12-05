import type { MetadataRoute } from "next";
import { config } from "@/data/config";
import projects from "@/data/projects";

const PAGES = ["", "/about", "/education", "/experience", "/projects", "/certificates", "/contact", "/resume"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((path) => ({
      url: `${config.site}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${config.site}/projects/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
