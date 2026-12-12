import React from "react";
import { Link } from "react-router-dom";
import { PublicShell } from "@/components/marketing/PublicShell";
import { DisclaimerNote, Section, SectionIntro } from "@/components/marketing/MarketingUI";
import { Reveal } from "@/components/marketing/Motion";
import { ALEX_DISCLAIMER, MARKETING_IMAGES } from "@/constants/marketing";

/**
 * Legal placeholders.
 *
 * No legal text is invented here. Each page states plainly that the final
 * document has not been published yet, except the digital economy disclaimer,
 * which repeats only the factual product statements used across the product.
 */
const PAGES = {
  terms: {
    eyebrow: "Legal",
    title: "Terms of Service",
    lead: "Draft placeholder. The final Terms of Service have not been published and require final legal review.",
    body: [
      "This page exists so the route is in place. It is not a contract, it is not a summary of one, and nothing on it should be relied upon.",
      "When the Terms are published they will cover account eligibility, acceptable behaviour inside the world, prohibited content and activity, moderation and suspension, and how the in-world economy may be used.",
    ],
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    lead: "Draft placeholder. The final Privacy Policy has not been published and requires final legal review.",
    body: [
      "This page exists so the route is in place. It does not describe current data practices and should not be relied upon.",
      "What is true of the product today: every citizen plays under a generated Alexander identity, your real name is not required for normal play, and citizens control their own profile visibility, discoverability and blocking inside the world.",
    ],
  },
  disclaimer: {
    eyebrow: "Legal",
    title: "Digital Economy Disclaimer",
    lead: "Alexanders.life is a digital-life game. Everything inside it is fictional.",
    body: [
      "ALEX is fictional in-world currency used only inside Alexanders.life. It has no real-world monetary value or cash-out and does not represent real-world currency, securities or ownership of real-world assets.",
      "All properties, land, buildings, vehicles, landmarks, digital objects, products and companies exist only inside the Alexander world. They confer no real-world title, equity, share or legal interest.",
      "There are no real-money deposits or cash-outs, no cryptocurrency, no tokens, no real-money trading and no gambling. ALEX cannot be exchanged for real money and is not an investment.",
      "Ownership units in Alexander companies are fictional game mechanics. They are not real-world securities and pay no real-world dividends.",
      "Nothing in Alexanders.life is financial advice or a financial product.",
    ],
  },
};

export default function LegalPage({ page = "terms" }) {
  const content = PAGES[page] || PAGES.terms;
  const isDisclaimer = page === "disclaimer";

  return (
    <PublicShell seo={{
      title: `${content.title} — Alexanders.life`,
      description: content.lead,
      image: MARKETING_IMAGES.heroCity,
      path: page === "disclaimer" ? "/digital-economy-disclaimer" : `/${page}`,
      robots: isDisclaimer ? undefined : "noindex, nofollow",
    }}>
      <Section className="pt-14">
        <SectionIntro level={1} eyebrow={content.eyebrow} title={content.title} lead={content.lead} />
        {!isDisclaimer && (
          <Reveal delay={80} className="mt-8">
            <p className="mono inline-flex rounded-full border border-gold/35 bg-gold/[0.07] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
              Draft · requires final legal review
            </p>
          </Reveal>
        )}
        <Reveal delay={140} className="mt-10 max-w-3xl space-y-5">
          {content.body.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-relaxed text-slate-400">{paragraph}</p>
          ))}
        </Reveal>
        <Reveal className="mt-12 flex flex-wrap gap-5">
          <Link to="/faq" className="mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-deep hover:text-gold-muted">
            Read the FAQ →
          </Link>
          <Link to="/economy" className="mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-deep hover:text-gold-muted">
            How the economy works →
          </Link>
        </Reveal>
      </Section>
      <Section className="!py-0 pb-16"><DisclaimerNote>{ALEX_DISCLAIMER}</DisclaimerNote></Section>
    </PublicShell>
  );
}
