import { JsonLd } from "@/components/ui/primitives";
import { LegalPage, type LegalClause } from "@/components/ui/LegalPage";
import { site } from "@/content/site";
import { pageMetadata, resolveLocale, type PageParams } from "@/lib/page";
import { breadcrumbJsonLd } from "@/lib/seo";

export const generateMetadata = pageMetadata({
  path: "/advertising-policy",
  title: { en: "Advertising policy" },
  description: {
    en: "What advertising WebNews accepts, how paid content is labelled, the categories we refuse, and how to complain about an advertisement.",
  },
});

/** DRAFT — have counsel review before launch. */
const clauses: LegalClause[] = [
  {
    heading: { en: "1. Editorial and advertising are separate" },
    body: [
      {
        en: "Advertising pays for journalism; it does not direct it. Booking a placement gives an advertiser no influence over what we report, when we report it, or whether we report on the advertiser.",
      },
    ],
  },
  {
    heading: { en: "2. Labelling" },
    body: [
      {
        en: "Every paid placement is marked — as “Advertisement”, “Sponsored” or “Partner content” — and is visually distinct from our reporting. Advertising may not imitate the look of WebNews articles, headlines or navigation.",
      },
    ],
  },
  {
    heading: { en: "3. Standards every advertisement must meet" },
    body: [
      {
        en: "Advertising must be legal, honest and truthful, and must not mislead by statement or omission. It must comply with the Consumer Protection Act, 2019, the Guidelines for Prevention of Misleading Advertisements, 2022, the Code of the Advertising Standards Council of India, and any law specific to the product.",
      },
      {
        en: "Claims must be capable of being substantiated, and we may ask for the evidence. Offers must state their material conditions clearly.",
      },
    ],
  },
  {
    heading: { en: "4. What we do not accept" },
    body: [
      {
        en: "We do not carry advertising for tobacco products; alcohol, including surrogate advertising; betting and gambling; weapons; products or services that are illegal in India; prescription medicines or remedies claiming to cure serious conditions; or adult content.",
      },
      {
        en: "We also refuse advertising that promotes hatred or discrimination, deceptive or unregistered investment schemes, counterfeit goods, malware, and anything that targets children inappropriately.",
      },
    ],
  },
  {
    heading: { en: "5. Categories that need extra checks" },
    body: [
      {
        en: "Financial products and services must come from an entity registered with the relevant regulator and carry the required risk disclosures. Real estate advertising must carry the project's RERA registration number. Health, education and employment advertising must not promise outcomes that cannot be shown.",
      },
      {
        en: "Political advertising must clearly identify who paid for it and must comply with the directions of the Election Commission of India during an election period. It is accepted on the same terms from all parties and candidates.",
      },
    ],
  },
  {
    heading: { en: "6. Creative and technical rules" },
    body: [
      {
        en: "We do not allow third-party tracking scripts in creative, audio that plays without the reader choosing it, fake buttons or system warnings, or anything that redirects the reader without a click. Advertising is matched to the section and language being read, not to a profile of the reader.",
      },
    ],
  },
  {
    heading: { en: "7. The advertiser's responsibility" },
    body: [
      {
        en: "The advertiser confirms that it holds the rights to everything in the creative, that the advertising is lawful and its claims are true, and that it holds any licence or approval the product requires. The advertiser is responsible for claims arising from its advertising.",
      },
    ],
  },
  {
    heading: { en: "8. Review, rejection and removal" },
    body: [
      {
        en: "All creative is reviewed before it runs. We may decline any advertisement, ask for changes, or withdraw one that is already running if it breaches this policy or draws a well-founded complaint. Refunds are handled under our Refund & Cancellation Policy.",
      },
    ],
  },
  {
    heading: { en: "9. Complaints about an advertisement" },
    body: [
      {
        en: `If you believe an advertisement on WebNews is misleading, offensive or unlawful, write to ${site.email} with the subject line "Advertising complaint" and a link or screenshot. We acknowledge complaints within 24 hours. You may also complain to the Advertising Standards Council of India.`,
      },
    ],
  },
];

export default async function AdvertisingPolicyPage({ params }: PageParams) {
  const locale = await resolveLocale(params);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: "Home", path: "/" },
          { name: "Advertising policy", path: "/advertising-policy" },
        ])}
      />
      <LegalPage
        locale={locale}
        eyebrow="Advertising policy"
        title="What we will and will not carry."
        lede="The rules every advertisement on WebNews has to meet, and the line we keep between advertising and reporting."
        updated="28 December 2026"
        clauses={clauses}
      />
    </>
  );
}
