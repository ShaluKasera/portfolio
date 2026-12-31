"use client";

import { ButtonLink } from "@/components/atoms/Button";
import { PageShell } from "@/components/templates/PageShell";

export default function ErrorPage() {
  return (
    <PageShell title={["Something broke"]} intro="This page didn't load. The rest of the site should still work.">
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </PageShell>
  );
}
