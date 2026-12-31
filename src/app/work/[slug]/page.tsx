import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/organisms/ContactCta";
import { CaseStudyLayout } from "@/components/templates/CaseStudyLayout";
import { projects } from "@/content/projects";
import { testimonials } from "@/content/testimonials";
import { getNextProject, getProject } from "@/lib/projects";

// Any other address returns a real 404 page
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const { src: url, alt, width, height } = project.cover;
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [{ url, alt, width, height }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <CaseStudyLayout
        project={project}
        testimonial={testimonials.find((item) => item.projectSlug === slug)}
        nextProject={getNextProject(slug)}
      />
      <ContactCta />
    </>
  );
}
