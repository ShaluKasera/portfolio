import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Badge } from "@/components/atoms/Badge";
import { ButtonLink } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { TextLink } from "@/components/atoms/TextLink";
import { TestimonialCard } from "@/components/molecules/TestimonialCard";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";
import type { Project, Testimonial } from "@/types";

interface CaseStudyLayoutProps {
  project: Project;
  testimonial?: Testimonial;
  nextProject: Project;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <Heading size="heading">{title}</Heading>
      <div className="mt-2">{children}</div>
    </Reveal>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid max-w-copy list-disc gap-1.5 pl-4 text-ink-muted marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function CaseStudyLayout({ project, testimonial, nextProject }: CaseStudyLayoutProps) {
  return (
    <article>
      <Container className="pt-8 sm:pt-12">
        <TextLink href="/work" className="text-small">All work</TextLink>
        <Heading as="h1" size="display" className="mt-5">
          <TextReveal lines={[project.title]} />
        </Heading>
        <div className="mt-2 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Text size="lead" muted>
            {project.summary}
          </Text>
          {project.links.length > 0 && (
            <div className="flex shrink-0 flex-wrap gap-3">
              {project.links.map((link, index) => (
                <ButtonLink
                  key={link.href}
                  href={link.href}
                  variant={index === 0 ? "primary" : "secondary"}
                >
                  {link.label}
                  <FiArrowUpRight aria-hidden />
                </ButtonLink>
              ))}
            </div>
          )}
        </div>

        <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
          <div className="mt-8 overflow-hidden rounded-card border border-line bg-surface-muted">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              sizes="(min-width: 1280px) 70rem, 100vw"
              loading="eager"
              fetchPriority="high"
              className="h-auto w-full"
            />
          </div>
        </ViewTransition>
      </Container>

      <Container className="grid gap-10 py-section lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div className="grid content-start gap-9">
          <Section title="The goal">
            <Text muted>{project.goal}</Text>
          </Section>
          <Section title="The solution">
            <Text muted>{project.solution}</Text>
          </Section>
          <Section title="What it includes">
            <BulletList items={project.highlights} />
          </Section>
          {project.results && project.results.length > 0 && (
            <Section title="Results">
              <BulletList items={project.results} />
            </Section>
          )}
        </div>

        <aside className="grid content-start gap-8 lg:border-l lg:border-line lg:pl-10">
          {project.role && (
            <Section title="My role">
              <Text muted>{project.role}</Text>
            </Section>
          )}
          <Section title="Built with">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item}>
                  <Badge>{item}</Badge>
                </li>
              ))}
            </ul>
          </Section>
        </aside>
      </Container>

      {project.gallery && project.gallery.length > 0 && (
        <Container
          className={cn(
            "grid gap-4 pb-section",
            // Phone screens sit side by side, wide screenshots stack
            project.type === "app" && "grid-cols-2 lg:grid-cols-4",
          )}
        >
          {project.gallery.map((image) => (
            <Reveal key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes={
                  project.type === "app"
                    ? "(min-width: 1024px) 16rem, 50vw"
                    : "(min-width: 1280px) 70rem, 100vw"
                }
                className="h-auto w-full rounded-card border border-line"
              />
            </Reveal>
          ))}
        </Container>
      )}

      {testimonial && (
        <Container className="pb-section">
          <Reveal>
            <TestimonialCard testimonial={testimonial} className="sm:p-8" />
          </Reveal>
        </Container>
      )}

      <div className="border-t border-line">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group block transition-colors hover:bg-surface"
        >
          <Container className="py-8">
            <span className="text-small text-ink-muted">Next project</span>
            <span className="mt-1 block font-display text-title font-semibold transition-colors group-hover:text-accent">
              {nextProject.title}
            </span>
          </Container>
        </Link>
      </div>
    </article>
  );
}
