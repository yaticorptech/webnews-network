import { JsonLd } from "@/components/ui/primitives";
import { LegalPage, type LegalClause } from "@/components/ui/LegalPage";
import { site } from "@/content/site";
import { pageMetadata, resolveLocale, type PageParams } from "@/lib/page";
import { breadcrumbJsonLd } from "@/lib/seo";

export const generateMetadata = pageMetadata({
  path: "/corrections",
  title: { en: "Corrections & takedown policy" },
  description: {
    en: "How to report an error, a copyright claim or a legal complaint to WebNews, how we correct the record, and when we remove content.",
  },
});

const registeredOffice = site.address.lines.join(", ");

/** DRAFT — have counsel review before launch. */
const clauses: LegalClause[] = [
  {
    heading: { en: "1. Reporting an error" },
    body: [
      {
        en: `If you believe something we published is wrong, write to ${site.email} with the subject line "Correction". Give us the headline or link, the statement you believe is wrong, what the correct position is, and anything that shows it.`,
      },
      {
        en: "You do not need to be the subject of the story to report an error.",
      },
    ],
  },
  {
    heading: { en: "2. How we correct" },
    body: [
      {
        en: "Errors of fact are corrected in the article as soon as they are confirmed, and a note is added saying what was changed and when. Significant corrections are noted at the top of the article.",
      },
      {
        en: "Spelling, grammar and formatting fixes that do not change meaning are made without a note. We do not quietly rewrite a story to hide a mistake, and we do not delete an article to avoid correcting it.",
      },
    ],
  },
  {
    heading: { en: "3. Clarifications and right of reply" },
    body: [
      {
        en: "Where a report was accurate but incomplete or open to misreading, we add a clarification. Where a person or organisation named in a report wishes to respond, we consider the reply and add it to the report where it is relevant and fair to do so.",
      },
    ],
  },
  {
    heading: { en: "4. Requests to remove content" },
    body: [
      {
        en: "Our archive is a public record, so removal is rare. We will consider it where the content is unlawful, where it identifies a child or a survivor of crime, where it creates a real risk to someone's safety, or where a court or competent authority orders it.",
      },
      {
        en: "Where a report was accurate when published, we usually prefer to update it — for example to record an acquittal or a settled dispute — or to remove identifying details, rather than take it down.",
      },
    ],
  },
  {
    heading: { en: "5. Copyright complaints" },
    body: [
      {
        en: `If you believe material on WebNews infringes your copyright, write to ${site.email} with the subject line "Copyright". Include a description of your work, evidence that you own it or are authorised to act for the owner, the link where it appears on WebNews, your contact details, and a statement that the use is not authorised and is not covered by an exception under the Copyright Act, 1957.`,
      },
      {
        en: "Where the complaint is made out, we remove or license the material and tell you which.",
      },
    ],
  },
  {
    heading: { en: "6. Defamation and other legal notices" },
    body: [
      {
        en: `Legal notices should be sent to ${site.registeredName}, ${registeredOffice}, with a copy to ${site.email}. Please identify the exact words complained of, the link, why you say they are false or unlawful, and what you are asking us to do.`,
      },
      {
        en: "Notices are reviewed by the editor responsible together with legal counsel. Sending a notice does not by itself lead to removal.",
      },
    ],
  },
  {
    heading: { en: "7. Court and government orders" },
    body: [
      {
        en: "We comply with valid orders of courts and competent authorities. Where we are permitted to, we note at the original address that content was removed or changed because of a legal order.",
      },
    ],
  },
  {
    heading: { en: "8. Timelines" },
    body: [
      {
        en: "We acknowledge requests under this policy within 24 hours and tell you our decision within 15 days. Requests involving safety, a child, or the identity of a survivor of crime are dealt with immediately.",
      },
    ],
  },
  {
    heading: { en: "9. If you disagree" },
    body: [
      {
        en: "If you are not satisfied with the outcome, you may raise a formal grievance and escalate it as set out on our Grievance Redressal page.",
      },
    ],
  },
];

export default async function CorrectionsPage({ params }: PageParams) {
  const locale = await resolveLocale(params);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: "Home", path: "/" },
          { name: "Corrections & takedowns", path: "/corrections" },
        ])}
      />
      <LegalPage
        locale={locale}
        eyebrow="Corrections & takedowns"
        title="Putting the record right."
        lede="How to report an error, a copyright claim or a legal complaint, and what we do when we receive one."
        updated="28 December 2026"
        clauses={clauses}
      />
    </>
  );
}
