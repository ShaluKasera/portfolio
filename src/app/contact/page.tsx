import type { Metadata } from "next";
import { TextLink } from "@/components/atoms/TextLink";
import { PageShell } from "@/components/templates/PageShell";
import { siteConfig, socialLinks } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Email or call ${siteConfig.name} about your website or app project.`,
};

const contactDetails = [
  { label: "Email", text: siteConfig.email, href: `mailto:${siteConfig.email}` },
  {
    label: "Phone",
    text: siteConfig.phone,
    href: `tel:${siteConfig.phone.replaceAll(" ", "")}`,
  },
  ...socialLinks.map(({ label, href }) => ({
    label,
    text: href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""),
    href,
  })),
];

export default function ContactPage() {
  return (
    <PageShell
      title={["Get in touch"]}
      intro="Email or call me about your website or app. Tell me what you're building, who it's for and when you need it."
    >
      <dl className="max-w-2xl divide-y divide-line border-y border-line">
        {contactDetails.map(({ label, text, href }) => (
          <div key={label} className="grid gap-1 py-4 sm:grid-cols-[1fr_3fr] sm:items-baseline">
            <dt className="text-small text-ink-muted">{label}</dt>
            <dd className="min-w-0 break-words">
              <TextLink href={href}>{text}</TextLink>
            </dd>
          </div>
        ))}
      </dl>
    </PageShell>
  );
}
