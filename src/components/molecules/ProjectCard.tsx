import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { BrowserFrame } from "@/components/molecules/BrowserFrame";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  headingLevel?: "h2" | "h3";
  /** Load the image straight away. Use for cards visible when the page opens. */
  eager?: boolean;
}

export function ProjectCard({ project, headingLevel = "h3", eager = false }: ProjectCardProps) {
  const image = {
    src: project.cover.src,
    width: project.cover.width,
    height: project.cover.height,
    sizes: "(min-width: 768px) 32rem, 100vw",
    loading: eager ? ("eager" as const) : ("lazy" as const),
  };

  return (
    <article className="group relative">
      <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
        <div className="aspect-video overflow-hidden rounded-card border border-line bg-surface-muted">
          {project.type === "app" ? (
            <Image
              {...image}
              alt=""
              className="size-full object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.02]"
            />
          ) : (
            <div className="px-6 pt-6 sm:px-9 sm:pt-9">
              <BrowserFrame
                {...image}
                alt=""
                className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5"
              />
            </div>
          )}
        </div>
      </ViewTransition>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <Heading as={headingLevel} size="heading">
          {/* prefetch loads the whole case study, so the image can expand into it */}
          <Link
            href={`/work/${project.slug}`}
            prefetch={true}
            className="transition-colors after:absolute after:inset-0 after:rounded-card group-hover:text-accent"
          >
            {project.title}
          </Link>
        </Heading>
        <span className="shrink-0 text-small text-ink-muted">{project.category}</span>
      </div>
      <Text size="small" muted className="mt-0.5">
        {project.summary}
      </Text>
    </article>
  );
}
