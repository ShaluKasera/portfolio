import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Reveal } from "@/components/motion/Reveal";
import { services } from "@/content/services";

export function Services() {
  return (
    <section className="border-y border-line bg-surface py-section">
      <Container className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <Heading>What I can do for you</Heading>
        <div className="divide-y divide-line">
          {services.map((service) => (
            <Reveal key={service.title} className="py-5 first:pt-0 last:pb-0">
              <div className="grid gap-1.5 sm:grid-cols-[2fr_3fr] sm:gap-8">
                <Heading as="h3" size="heading">
                  {service.title}
                </Heading>
                <Text muted>{service.description}</Text>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
