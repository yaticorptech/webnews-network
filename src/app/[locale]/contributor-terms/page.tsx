import { JsonLd } from "@/components/ui/primitives";
import { LegalPage, type LegalClause } from "@/components/ui/LegalPage";
import { site } from "@/content/site";
import { pageMetadata, resolveLocale, type PageParams } from "@/lib/page";
import { breadcrumbJsonLd } from "@/lib/seo";

export const generateMetadata = pageMetadata({
  path: "/contributor-terms",
  title: { en: "Contributor terms" },
  description: {
    en: "The terms for correspondents, freelance journalists, photographers and organisations who submit content to WebNews — ownership, editing, conduct and payment.",
  },
});

/**
 * DRAFT — the ownership, licence and payment positions below are proposed as
 * a starting point. Confirm them with the business and counsel before launch.
 */
const clauses: LegalClause[] = [
  {
    heading: { en: "1. Who these terms apply to" },
    body: [
      {
        en: "These terms apply to anyone who sends WebNews material for publication without being an employee: local correspondents, freelance journalists, writers, photographers and videographers, and organisations — schools, NGOs, businesses and institutions — that submit announcements or updates.",
      },
      {
        en: "Where you have a signed engagement letter or agreement with us, that document applies wherever it differs from this page.",
      },
    ],
  },
  {
    heading: { en: "2. Your work remains yours" },
    body: [
      {
        en: "You keep the copyright in what you submit. By submitting it you give WebNews Network a non-exclusive, worldwide, royalty-free and perpetual licence to publish, edit, translate, adapt, archive and promote it across our platforms and our social media channels.",
      },
      {
        en: "Work that we commission and pay for is owned as set out in the engagement letter for that work.",
      },
    ],
  },
  {
    heading: { en: "3. What you confirm when you submit" },
    body: [
      {
        en: "That the work is your own, is accurate to the best of your knowledge, and has not been copied from anyone else. That you took the photographs and video you send, or hold permission to use them. That it does not defame anyone, invade anyone's privacy, or break the law.",
      },
      {
        en: "That you have told us about anything an editor would want to know — including any relationship with the people or organisations in the story, and anything you were unable to verify.",
      },
    ],
  },
  {
    heading: { en: "4. Editorial control" },
    body: [
      {
        en: "Editors decide whether, when and how a submission is published. We may edit it, write the headline, translate it, combine it with other reporting, or decline it. Submission does not guarantee publication, and bylines are given at the editor's discretion.",
      },
    ],
  },
  {
    heading: { en: "5. Conduct" },
    body: [
      {
        en: "You follow our Code of Ethics. You identify yourself honestly when gathering news. You do not accept or demand money, gifts or favours in connection with coverage, do not promise coverage to anyone, and do not use the WebNews name for personal advantage.",
      },
      {
        en: "Your safety comes before any story. Do not put yourself or others at risk to gather material.",
      },
    ],
  },
  {
    heading: { en: "6. AI tools" },
    body: [
      {
        en: "Tell us if you used AI tools in preparing a submission. Do not submit AI-generated images, audio, video or quotations as if they were real, and check every fact an AI tool gives you.",
      },
    ],
  },
  {
    heading: { en: "7. Payment" },
    body: [
      {
        en: "Payment is made only where it was agreed in writing before the work was done; the rate and schedule are set out in that agreement. Unsolicited submissions and submissions from organisations are not paid. Taxes are deducted where the law requires.",
      },
    ],
  },
  {
    heading: { en: "8. Independent status" },
    body: [
      {
        en: "Contributors are independent and are not employees or agents of WebNews Network. You may not sign agreements, collect payments or make commitments on our behalf.",
      },
      {
        en: "A press or identity card is valid only if issued by the company in writing. It remains the company's property and must be returned when asked.",
      },
    ],
  },
  {
    heading: { en: "9. Submissions from organisations" },
    body: [
      {
        en: "The person submitting on behalf of an organisation confirms they are authorised to do so. Photographs or details of children may be submitted only with the consent of a parent or guardian. Content supplied by an organisation is identified as such when published.",
      },
    ],
  },
  {
    heading: { en: "10. Your personal data" },
    body: [
      {
        en: "We use your contact and payment details to work with you, credit you and pay you, and handle them as described in our Privacy Policy.",
      },
    ],
  },
  {
    heading: { en: "11. Corrections, removal and ending the arrangement" },
    body: [
      {
        en: "If you learn that something you submitted is wrong, tell us at once. You may ask us to stop using future submissions at any time, and we may stop accepting them. The licence for work already published continues, so that the public record stays intact.",
      },
    ],
  },
  {
    heading: { en: "12. Responsibility" },
    body: [
      {
        en: "You are responsible for loss we suffer because a confirmation you gave in section 3 turns out to be untrue.",
      },
    ],
  },
  {
    heading: { en: "13. Governing law" },
    body: [
      {
        en: `These terms are governed by the laws of India. Questions: ${site.email}.`,
      },
    ],
  },
];

export default async function ContributorTermsPage({ params }: PageParams) {
  const locale = await resolveLocale(params);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: "Home", path: "/" },
          { name: "Contributor terms", path: "/contributor-terms" },
        ])}
      />
      <LegalPage
        locale={locale}
        eyebrow="Contributor terms"
        title="Working with the newsroom."
        lede="What correspondents, freelancers and organisations agree to when they send us material, and what we commit to in return."
        updated="28 December 2026"
        clauses={clauses}
      />
    </>
  );
}
