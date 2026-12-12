import React from "react";
import { useLocation } from "react-router-dom";
import { PublicShell } from "@/components/marketing/PublicShell";
import { PrimaryCta, Section, SectionIntro, SecondaryCta } from "@/components/marketing/MarketingUI";

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <PublicShell seo={{
      title: "Page Not Found — Alexanders.life",
      description: "The page you requested could not be found.",
      path: pathname,
      robots: "noindex, nofollow",
    }}>
      <Section className="pt-14">
        <SectionIntro level={1} eyebrow="404 · Not found" title="This page isn't here."
          lead="The link may be out of date, or the page may have moved. You can continue exploring Alexanders.life or return to the homepage." />
        <div className="mt-8 flex flex-wrap gap-3">
          <SecondaryCta to="/">Back to the homepage</SecondaryCta>
          <PrimaryCta>Join Alexanders</PrimaryCta>
        </div>
      </Section>
    </PublicShell>
  );
}
