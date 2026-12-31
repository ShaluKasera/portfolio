import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { TestimonialCard } from "@/components/molecules/TestimonialCard";
import { Marquee } from "@/components/motion/Marquee";
import { testimonials } from "@/content/testimonials";

export function Testimonials() {
  return (
    <section className="pb-section">
      <Container>
        <Heading className="mb-5">What clients say</Heading>
      </Container>
      <Marquee label="Client testimonials">
        {testimonials.map((testimonial) => (
          <TestimonialCard
            key={testimonial.name}
            testimonial={testimonial}
            className="mr-4 w-[82vw] max-w-sm text-small"
          />
        ))}
      </Marquee>
    </section>
  );
}
