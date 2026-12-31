import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { TextLink } from "@/components/atoms/TextLink";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { getFeaturedProjects } from "@/lib/projects";

export function FeaturedWork() {
  return (
    <section className="pb-section">
      <Container>
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Heading>Selected work</Heading>
          <TextLink href="/work" className="text-small">See all projects</TextLink>
        </div>
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 md:gap-y-12">
          {getFeaturedProjects().map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
