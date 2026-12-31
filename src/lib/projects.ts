import { projects } from "@/content/projects";
import type { Project, ProjectType } from "@/types";

export const projectTypeLabels: Record<ProjectType, string> = {
  website: "Websites",
  app: "Apps",
};

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

/** The project after this one, wrapping back to the first. */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
