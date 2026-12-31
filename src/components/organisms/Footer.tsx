import { Container } from "@/components/atoms/Container";
import { TextLink } from "@/components/atoms/TextLink";
import { SocialLinks } from "@/components/molecules/SocialLinks";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid gap-1">
          <span className="text-small font-medium">{siteConfig.name}</span>
          <TextLink href={`mailto:${siteConfig.email}`} className="text-small">{siteConfig.email}</TextLink>
        </div>
        <SocialLinks />
      </Container>
    </footer>
  );
}
