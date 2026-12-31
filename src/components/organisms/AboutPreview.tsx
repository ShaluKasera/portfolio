import Image from "next/image";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { TextLink } from "@/components/atoms/TextLink";
import { Reveal } from "@/components/motion/Reveal";
import { about } from "@/content/about";

export function AboutPreview() {
  return (
    <section className="py-section">
      <Container>
        <Reveal className="grid items-center gap-8 md:grid-cols-[14rem_1fr] md:gap-12">
          <Image
            {...about.portrait}
            alt={about.portrait.alt}
            sizes="(min-width: 768px) 14rem, 11rem"
            className="h-auto w-44 md:w-full rounded-card"
          />
          <div>
            <Heading>One person, start to finish</Heading>
            <Text size="lead" className="mt-3">
              {about.intro}
            </Text>
            <Text muted className="mt-3">
              {about.story[0]}
            </Text>
            <p className="mt-5 text-small">
              <TextLink href="/about">More about me</TextLink>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
