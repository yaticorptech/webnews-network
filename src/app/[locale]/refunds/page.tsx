import { JsonLd } from "@/components/ui/primitives";
import { LegalPage, type LegalClause } from "@/components/ui/LegalPage";
import { site } from "@/content/site";
import { pageMetadata, resolveLocale, type PageParams } from "@/lib/page";
import { breadcrumbJsonLd } from "@/lib/seo";

export const generateMetadata = pageMetadata({
  path: "/refunds",
  title: { en: "Refund & cancellation policy" },
  description: {
    en: "How to cancel an advertising booking or other paid service with WebNews Network, what is refunded, and how long refunds take.",
  },
});

/**
 * DRAFT — the notice periods and refund timelines below are commercial terms
 * proposed as a starting point. Confirm them with the business and counsel
 * before launch.
 */
const clauses: LegalClause[] = [
  {
    heading: { en: "1. What this covers" },
    body: [
      {
        en: "This policy applies to advertising placements and other paid services booked with WebNews Network. Reading WebNews is free, so there is nothing to refund to readers.",
      },
      {
        en: "Where a signed order or agreement sets different terms, that document applies.",
      },
    ],
  },
  {
    heading: { en: "2. Cancelling before a campaign starts" },
    body: [
      {
        en: "You may cancel a booking at any time before the campaign goes live and receive a full refund of the amount paid.",
      },
    ],
  },
  {
    heading: { en: "3. Cancelling a running campaign" },
    body: [
      {
        en: "You may stop a campaign that is already running. We end it within one working day of your request and refund the undelivered portion on a pro-rata basis. The portion already delivered is not refundable.",
      },
    ],
  },
  {
    heading: { en: "4. If we reject or withdraw an advertisement" },
    body: [
      {
        en: "If we decline your creative before it runs and you choose not to revise it, you receive a full refund. If we withdraw a running advertisement because it breaches our Advertising Policy, we refund the undelivered portion pro rata.",
      },
      {
        en: "If we are unable to deliver what was booked for a reason on our side, you may choose between an equivalent placement at no extra cost and a pro-rata refund.",
      },
    ],
  },
  {
    heading: { en: "5. What is not refundable" },
    body: [
      {
        en: "Impressions or days already delivered, and design, production or content work already carried out at your request, are not refundable.",
      },
    ],
  },
  {
    heading: { en: "6. How to request a cancellation or refund" },
    body: [
      {
        en: `Write to ${site.email} with the subject line "Refund request" and your booking reference or invoice number, or call ${site.phone.display}. If you dispute what was delivered, tell us within 15 days of the campaign ending so the delivery records can be checked.`,
      },
    ],
  },
  {
    heading: { en: "7. How refunds are paid" },
    body: [
      {
        en: "We confirm the outcome of a refund request within 5 working days. Approved refunds are returned to the original payment method within 7 to 10 working days of approval; your bank or card issuer may take additional time to show the credit.",
      },
      {
        en: "Where GST was charged, we issue a credit note and the tax is adjusted as the law provides.",
      },
    ],
  },
  {
    heading: { en: "8. Duplicate and mistaken payments" },
    body: [
      {
        en: "If you were charged twice, or charged an amount that differs from your order, tell us and we will refund the difference in full.",
      },
    ],
  },
  {
    heading: { en: "9. Disputes" },
    body: [
      {
        en: "If you disagree with a decision under this policy, you may raise a grievance as set out on our Grievance Redressal page. This policy is governed by the laws of India.",
      },
    ],
  },
];

export default async function RefundsPage({ params }: PageParams) {
  const locale = await resolveLocale(params);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: "Home", path: "/" },
          { name: "Refunds & cancellations", path: "/refunds" },
        ])}
      />
      <LegalPage
        locale={locale}
        eyebrow="Refunds & cancellations"
        title="Clear terms if plans change."
        lede="What happens when a booking is cancelled, by you or by us, and how the money comes back."
        updated="28 December 2026"
        clauses={clauses}
      />
    </>
  );
}
