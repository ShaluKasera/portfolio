"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import { projectTypeLabels } from "@/lib/projects";
import { transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { Project, ProjectType } from "@/types";

type Filter = ProjectType | "all";

/** All projects. The filter only shows once there is more than one type. */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const types = [...new Set(projects.map((project) => project.type))];
  const visible = projects.filter((project) => filter === "all" || project.type === filter);
  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: "All" },
    ...types.map((type) => ({ value: type, label: projectTypeLabels[type] })),
  ];

  return (
    <>
      {types.length > 1 && (
        <div role="group" aria-label="Filter projects" className="mb-8 flex gap-2">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className={cn(
                "relative min-h-11 rounded-control px-4 text-small font-medium transition-colors",
                filter === value ? "text-on-accent" : "text-ink-muted hover:text-ink",
              )}
            >
              {filter === value && (
                <motion.span
                  layoutId="active-filter"
                  transition={transitions.layout}
                  className="absolute inset-0 rounded-control bg-accent"
                />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 md:gap-y-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={transitions.layout}
            >
              <ProjectCard project={project} headingLevel="h2" eager={index < 2} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
