import { ButtonLink } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { BrowserFrame } from "@/components/molecules/BrowserFrame";
import { Magnetic } from "@/components/motion/Magnetic";
import { TextReveal } from "@/components/motion/TextReveal";
import { hero } from "@/content/home";
import { getProject } from "@/lib/projects";

export function Hero() {
  const front = getProject(hero.frontProject);
  const back = getProject(hero.backProject);

  return (
    <Container className="grid items-center gap-12 py-section lg:grid-cols-[5fr_6fr] lg:gap-16">
      <div>
        <Heading as="h1" size="display">
          <TextReveal lines={hero.headline} />
        </Heading>
        <div className="animate-rise [animation-delay:200ms]">
          <Text size="lead" muted className="mt-4">
            {hero.intro}
          </Text>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Magnetic>
              <ButtonLink href="/contact">Start a project</ButtonLink>
            </Magnetic>
            <ButtonLink href="/work" variant="secondary">
              See my work
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Decorative: these projects are listed with links on the work page */}
      {front && back && (
        <div aria-hidden className="relative pb-[14%]">
          <div className="ml-auto w-[82%] animate-rise [animation-delay:250ms]">
            <BrowserFrame
              src={back.cover.src}
              alt=""
              width={back.cover.width}
              height={back.cover.height}
              sizes="(min-width: 1024px) 30rem, 82vw"
              loading="eager"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[72%] animate-rise [animation-delay:400ms]">
            <BrowserFrame
              src={front.cover.src}
              alt=""
              width={front.cover.width}
              height={front.cover.height}
              sizes="(min-width: 1024px) 26rem, 72vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      )}
    </Container>
  );
}
