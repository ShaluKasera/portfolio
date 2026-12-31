import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/atoms/Badge";
import { ButtonLink } from "@/components/atoms/Button";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { SocialLinks } from "@/components/molecules/SocialLinks";
import { Reveal } from "@/components/motion/Reveal";
import { ContactCta } from "@/components/organisms/ContactCta";
import { PageShell } from "@/components/templates/PageShell";
import { siteConfig } from "@/config/site";
import { about, education, skillGroups } from "@/content/about";

export const metadata: Metadata = { title: "About", description: about.intro };

export default function AboutPage() {
  return (
    <>
      <PageShell title={about.headline}>
        <div className="grid items-start gap-8 md:grid-cols-[17rem_1fr] md:gap-12">
          <Image
            {...about.portrait}
            alt={about.portrait.alt}
            sizes="(min-width: 768px) 17rem, 14rem"
            loading="eager"
            className="h-auto w-56 md:w-full rounded-card"
          />
          <div className="grid gap-4">
            <Text size="lead">{about.intro}</Text>
            {about.story.map((paragraph) => (
              <Text key={paragraph} muted>
                {paragraph}
              </Text>
            ))}
            <div className="mt-3 flex flex-wrap items-center gap-6">
              <ButtonLink href={siteConfig.resumeUrl} variant="secondary">
                View my résumé
              </ButtonLink>
              <SocialLinks />
            </div>
          </div>
        </div>

        <section className="mt-section">
          <Heading>What I work with</Heading>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {skillGroups.map((group) => (
              <Reveal key={group.title} className="grid gap-2 py-4 sm:grid-cols-[1fr_3fr]">
                <dt className="text-small font-medium">{group.title}</dt>
                <dd className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </dd>
              </Reveal>
            ))}
          </dl>
        </section>

        <section className="mt-section">
          <Heading>Education</Heading>
          {education.map((item) => (
            <Reveal key={item.title} className="mt-4">
              <Heading as="h3" size="heading">
                {item.title}
              </Heading>
              <Text className="mt-1">{item.place}</Text>
              <Text muted>{item.period}</Text>
            </Reveal>
          ))}
        </section>
      </PageShell>
      <ContactCta />
    </>
  );
}
