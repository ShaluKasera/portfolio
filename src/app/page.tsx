import { AboutPreview } from "@/components/organisms/AboutPreview";
import { ContactCta } from "@/components/organisms/ContactCta";
import { FeaturedWork } from "@/components/organisms/FeaturedWork";
import { Hero } from "@/components/organisms/Hero";
import { Services } from "@/components/organisms/Services";
import { Testimonials } from "@/components/organisms/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <Services />
      <AboutPreview />
      <Testimonials />
      <ContactCta />
    </>
  );
}
