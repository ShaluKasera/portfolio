import type { Metadata } from "next";
import { ButtonLink } from "@/components/atoms/Button";
import { PageShell } from "@/components/templates/PageShell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageShell title={["Page not found"]} intro="The link may be old, or the address mistyped.">
      <ButtonLink href="/work">See my work</ButtonLink>
    </PageShell>
  );
}
