import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", "/contact"];
  const caseStudies = projects.map((project) => `/work/${project.slug}`);
  return [...pages, ...caseStudies].map((path) => ({ url: `${siteConfig.url}${path}` }));
}
