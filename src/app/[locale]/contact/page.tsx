import {
  ButtonLink,
  Card,
  JsonLd,
  PageHero,
  Section,
  SectionHead,
} from "@/components/ui/primitives";
import { site } from "@/content/site";
import { t } from "@/i18n/localized";
import { pageMetadata, resolveLocale, type PageParams } from "@/lib/page";
import { breadcrumbJsonLd } from "@/lib/seo";

export const generateMetadata = pageMetadata({
  path: "/contact",
  title: { en: "Contact" },
  description: {
    en: "Let's connect — general enquiries, advertising, partnerships, careers, editorial and corporate contacts for WebNews Network Pvt. Ltd.",
  },
});

/** Topics only pre-fill the subject line — everything lands in one inbox. */
const topics = [
  { label: { en: "General" }, subject: "General enquiry" },
  { label: { en: "Advertising" }, subject: "Advertising enquiry" },
  { label: { en: "Partnerships" }, subject: "Partnership enquiry" },
  { label: { en: "Careers" }, subject: "Careers enquiry" },
  { label: { en: "Editorial" }, subject: "Editorial enquiry" },
  { label: { en: "Corporate" }, subject: "Corporate enquiry" },
];

const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export default async function ContactPage({ params }: PageParams) {
  const locale = await resolveLocale(params);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageHero
        eyebrow="Contact"
        title="Let's Connect."
        lede="Have a question, partnership proposal, advertising enquiry or media request? We're listening."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.62fr_0.38fr]">
          <Card className="p-8 md:p-10">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Contact us
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
              One inbox for every enquiry — advertising, partnerships, careers,
              editorial and corporate. Write or call and the right person will
              get back to you.
            </p>

            <dl className="mt-8 grid gap-8 border-t border-subtle pt-8 sm:grid-cols-2">
              <div className="min-w-0">
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Email
                </dt>
                <dd className="mt-2">
                  <a
                    href={mailto("Enquiry")}
                    className="break-all text-lg font-semibold text-strong transition-colors hover:text-accent md:text-xl"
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
                    className="text-lg font-semibold tabular-nums text-strong transition-colors hover:text-accent md:text-xl"
                  >
                    {site.phone.display}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={mailto("Enquiry")} external>
                Send an email
              </ButtonLink>
              <a
                href={`tel:${site.phone.e164}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-subtle px-5 py-2.5 text-sm font-semibold text-strong transition-colors duration-200 hover:border-[color-mix(in_oklab,var(--accent)_60%,transparent)] hover:text-accent"
              >
                Call us
              </a>
            </div>

            <div className="mt-8 border-t border-subtle pt-6">
              <p className="text-sm text-muted">
                Writing about something specific? Pick a topic and we&apos;ll
                fill in the subject line.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <li key={topic.subject}>
                    <a
                      href={mailto(topic.subject)}
                      className="inline-flex min-h-10 items-center rounded-full border border-subtle px-4 text-sm font-medium text-body transition-colors hover:border-[color-mix(in_oklab,var(--accent)_60%,transparent)] hover:text-accent"
                    >
                      {t(topic.label, locale)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <aside className="space-y-5">
            <Card>
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                Registered office
              </h2>
              <address className="mt-4 not-italic text-sm leading-relaxed text-body">
                <span className="font-semibold text-strong">
                  {site.registeredName}
                </span>
                {site.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <dl className="mt-5 space-y-3 border-t border-subtle pt-5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">CIN</dt>
                  <dd className="break-all text-right tabular-nums text-body">
                    {site.cin}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">D-U-N-S</dt>
                  <dd className="tabular-nums text-body">{site.duns}</dd>
                </div>
              </dl>
            </Card>

            <Card>
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                Social
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {(Object.keys(site.social) as (keyof typeof site.social)[]).map(
                  (key) => (
                    <li key={key}>
                      <a
                        href={site.social[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted transition-colors hover:text-accent"
                      >
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </Card>
          </aside>
        </div>
      </Section>

      <Section tone="sunken">
        <SectionHead
          eyebrow="Grievance"
          title="Something we should put right?"
          lede="Grievances about published content, advertising or the service are acknowledged within 24 hours and decided within 15 days."
        />
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`/${locale}/grievance`}>
            How to raise a grievance
          </ButtonLink>
          <ButtonLink href={`/${locale}/corrections`} variant="secondary">
            Corrections &amp; takedowns
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
