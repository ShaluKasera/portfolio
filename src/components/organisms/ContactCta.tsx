import { ButtonLink } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { contactCta } from "@/content/home";

export function ContactCta() {
  return (
    <section className="border-t border-line bg-surface py-14">
      <Container>
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Heading>{contactCta.title}</Heading>
            <Text muted className="mt-1.5">
              {contactCta.text}
            </Text>
          </div>
          <div className="shrink-0">
            <Magnetic>
              <ButtonLink href="/contact">Start a project</ButtonLink>
            </Magnetic>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
