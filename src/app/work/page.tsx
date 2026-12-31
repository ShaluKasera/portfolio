import type { Metadata } from "next";
import { ContactCta } from "@/components/organisms/ContactCta";
import { ProjectGrid } from "@/components/organisms/ProjectGrid";
import { PageShell } from "@/components/templates/PageShell";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites and Android apps designed and built by Shalu Kumari.",
};

export default function WorkPage() {
  return (
    <>
      <PageShell
        title={["Work"]}
        intro="Online stores, platforms and an Android app. Open any project to see what it needed and how it was built."
      >
        <ProjectGrid projects={projects} />
      </PageShell>
      <ContactCta />
    </>
  );
}
