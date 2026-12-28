import { Card, JsonLd } from "@/components/ui/primitives";
import { LegalPage, type LegalClause } from "@/components/ui/LegalPage";
import { site } from "@/content/site";
import { pageMetadata, resolveLocale, type PageParams } from "@/lib/page";
import { breadcrumbJsonLd } from "@/lib/seo";

export const generateMetadata = pageMetadata({
  path: "/grievance",
  title: { en: "Grievance redressal" },
  description: {
    en: "How to raise a grievance with WebNews Network, who handles it, the 24-hour acknowledgement and 15-day decision timelines, and how to escalate.",
  },
});

const officer = site.grievanceOfficer;

/** DRAFT — have counsel review before launch. */
const clauses: LegalClause[] = [
  {
    heading: { en: "1. What you can raise" },
    body: [
      {
        en: "Anyone may raise a grievance about content published by WebNews — its accuracy, fairness, intrusion into privacy, or any breach of our Code of Ethics — and about advertising we carry, the way we handle personal data, or the service itself.",
      },
      {
        en: "Raising a grievance is free. You do not need a lawyer, and you do not need to be the person named in the story.",
      },
    ],
  },
  {
    heading: { en: "2. How to raise it" },
    body: [
      {
        en: `Write to ${site.email} with the subject line "Grievance", call ${site.phone.display}, or send a letter to the registered office shown above, marked for the attention of the ${officer.designation}.`,
      },
      {
        en: "Tell us your name and how to reach you, the headline or link and the date of publication, what you believe is wrong and why, and the outcome you are asking for. Attach anything that supports the complaint.",
      },
      {
        en: "We can act on an anonymous complaint, but we cannot acknowledge it or tell you the result.",
      },
    ],
  },
  {
    heading: { en: "3. What happens next" },
    body: [
      {
        en: "We acknowledge every grievance within 24 hours of receiving it and give you a reference number. The complaint is examined by someone who was not responsible for the content complained about.",
      },
      {
        en: "We tell you our decision, with reasons, within 15 days of the grievance being registered. Matters involving a risk to someone's safety, a child, or the identity of a survivor of crime are taken up immediately.",
      },
    ],
  },
  {
    heading: { en: "4. Possible outcomes" },
    body: [
      {
        en: "Depending on what we find, we may publish a correction or clarification, carry your reply, edit or remove the content, apologise, or explain why we believe no change is warranted. Our Corrections & Takedowns policy describes each of these.",
      },
    ],
  },
  {
    heading: { en: "5. If you are not satisfied" },
    body: [
      {
        en: site.selfRegulatoryBody
          ? `If you disagree with our decision, or do not hear from us within 15 days, you may appeal within 15 days to ${site.selfRegulatoryBody}, the self-regulating body of which WebNews is a member.`
          : "If you disagree with our decision, or do not hear from us within 15 days, the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 allow you to appeal within 15 days to the self-regulating body of which the publisher is a member. The details of our self-regulating body will be published on this page once membership is confirmed.",
      },
      {
        en: "A further appeal lies to the oversight mechanism of the Ministry of Information and Broadcasting, Government of India.",
      },
    ],
  },
  {
    heading: { en: "6. Personal data grievances" },
    body: [
      {
        en: "Requests and complaints about your personal data — access, correction, erasure or withdrawal of consent — go to the same contact. We respond within 30 days. If you remain dissatisfied you may complain to the Data Protection Board of India. Our Privacy Policy sets out your rights in full.",
      },
    ],
  },
  {
    heading: { en: "7. Records" },
    body: [
      {
        en: "We keep a record of every grievance received and the action taken on it, and publish disclosures about grievances as the Rules require.",
      },
      {
        en: `Nothing on this page limits any other remedy the law gives you. Questions about the process: ${site.email}.`,
      },
    ],
  },
];

export default async function GrievancePage({ params }: PageParams) {
  const locale = await resolveLocale(params);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: "Home", path: "/" },
          { name: "Grievance redressal", path: "/grievance" },
        ])}
      />
      <LegalPage
        locale={locale}
        eyebrow="Grievance redressal"
        title="Tell us what we got wrong."
        lede="Every grievance is acknowledged within 24 hours and decided within 15 days. This page explains who handles it and what you can expect."
        updated="28 December 2026"
        clauses={clauses}
      >
        <Card className="p-7 md:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            {officer.designation}
          </h2>
          <address className="mt-4 not-italic text-sm leading-relaxed text-body">
            {officer.name ? (
              <span className="block text-lg font-semibold text-strong">
                {officer.name}
              </span>
            ) : null}
            <span className="block font-semibold text-strong">
              {site.registeredName}
            </span>
            {site.address.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <dl className="mt-6 grid gap-6 border-t border-subtle pt-6 sm:grid-cols-2">
            <div className="min-w-0">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${site.email}?subject=Grievance`}
                  className="break-all text-base font-semibold text-accent hover:underline"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Phone
              </dt>
              <dd className="mt-2">
                <a
                  href={`tel:${site.phone.e164}`}
                  className="text-base font-semibold tabular-nums text-accent hover:underline"
                >
                  {site.phone.display}
                </a>
              </dd>
            </div>
          </dl>
        </Card>
      </LegalPage>
    </>
  );
}
