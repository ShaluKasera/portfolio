import type { ReactNode } from "react";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { TextReveal } from "@/components/motion/TextReveal";

interface PageShellProps {
  title: string[];
  intro?: string;
  children: ReactNode;
}

/** The shared frame for inner pages: large title, introduction, then content. */
export function PageShell({ title, intro, children }: PageShellProps) {
  return (
    <Container className="pt-12 pb-section sm:pt-16">
      <Heading as="h1" size="display">
        <TextReveal lines={title} />
      </Heading>
      {intro && (
        <Text size="lead" muted className="mt-3 animate-rise [animation-delay:200ms]">
          {intro}
        </Text>
      )}
      <div className="mt-10 animate-rise [animation-delay:300ms]">{children}</div>
    </Container>
  );
}
