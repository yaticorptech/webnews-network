import { JsonLd } from "@/components/ui/primitives";
import { LegalPage, type LegalClause } from "@/components/ui/LegalPage";
import { site } from "@/content/site";
import { pageMetadata, resolveLocale, type PageParams } from "@/lib/page";
import { breadcrumbJsonLd } from "@/lib/seo";

export const generateMetadata = pageMetadata({
  path: "/ethics",
  title: { en: "Code of ethics" },
  description: {
    en: "The editorial code WebNews follows: the Press Council's Norms of Journalistic Conduct, the Digital Media Ethics Code, and our own standards on accuracy, fairness, privacy and AI.",
  },
});

/** DRAFT — have counsel review before launch. */
const clauses: LegalClause[] = [
  {
    heading: { en: "1. The code we follow" },
    body: [
      {
        en: "WebNews adheres to the Code of Ethics for publishers of news and current affairs under the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021.",
      },
      {
        en: "That means we follow the Norms of Journalistic Conduct of the Press Council of India under the Press Council Act, 1978, and the Programme Code under section 5 of the Cable Television Networks (Regulation) Act, 1995, and we do not publish content that is prohibited under any law in force.",
      },
      {
        en: "The sections below are the standards we hold ourselves to on top of that. They apply to staff, correspondents and freelance contributors alike.",
      },
    ],
  },
  {
    heading: { en: "2. Accuracy and verification" },
    body: [
      {
        en: "We publish what we have checked. Facts are verified with the people and documents concerned before publication, and speed is never a reason to skip that step. Reports that could not be fully verified say so plainly.",
      },
      {
        en: "Headlines, images and captions must be supported by the story beneath them. News is kept distinct from opinion, and opinion is labelled.",
      },
    ],
  },
  {
    heading: { en: "3. Fairness and right of reply" },
    body: [
      {
        en: "People and organisations criticised in a report are given a fair chance to respond before we publish, and their response is reported. Where a reply arrives after publication, we add it.",
      },
      {
        en: "We report court proceedings and matters under investigation with care, and do not present an accusation as a finding of guilt.",
      },
    ],
  },
  {
    heading: { en: "4. Independence" },
    body: [
      {
        en: "Editorial decisions are made by editors. Advertisers, sponsors, partners and investors have no say over what we report or how we report it.",
      },
      {
        en: "Our journalists do not accept money, gifts or favours for coverage, do not report on matters in which they have a personal or financial interest without disclosing it, and do not use the WebNews name for private advantage.",
      },
    ],
  },
  {
    heading: { en: "5. Privacy, children and vulnerable people" },
    body: [
      {
        en: "We intrude on private life only where there is a real public interest. We do not identify survivors of sexual offences, or children who are victims, witnesses or accused, as the law requires.",
      },
      {
        en: "We take particular care with people who are grieving or in distress. Reports on suicide avoid describing method and carry helpline information.",
      },
    ],
  },
  {
    heading: { en: "6. Restraint on sensitive subjects" },
    body: [
      {
        en: "We do not publish material that promotes hatred or violence against any community, or that is likely to inflame communal tension. Reporting on communal incidents, caste, religion and violence is handled with restraint and verified before it is published.",
      },
      {
        en: "We do not publish obscene content, and graphic images are used only where they are necessary to the story, with a warning.",
      },
    ],
  },
  {
    heading: { en: "7. Sources and attribution" },
    body: [
      {
        en: "We name our sources wherever we can. Anonymity is granted only where a source faces real risk and the information matters to the public, and an editor must know who the source is.",
      },
      {
        en: "We do not plagiarise. Work taken from other publishers, agencies or social media is credited, and used only as the law and their terms allow.",
      },
    ],
  },
  {
    heading: { en: "8. AI-assisted journalism" },
    body: [
      {
        en: "We use AI tools to assist with tasks such as translation, transcription and summarising. A human editor reviews and is accountable for everything we publish.",
      },
      {
        en: "We do not publish synthetic images, audio or quotations as if they were real. Where AI has played a material part in producing a piece, we say so.",
      },
    ],
  },
  {
    heading: { en: "9. Advertising and sponsored content" },
    body: [
      {
        en: "Paid content is always labelled as advertising or sponsored content and is visually distinct from our reporting. Our Advertising Policy sets out what we accept.",
      },
    ],
  },
  {
    heading: { en: "10. Accountability" },
    body: [
      {
        en: "When we get something wrong, we correct it openly — see our Corrections & Takedowns policy. Anyone who believes we have breached this code may raise a grievance, which we acknowledge within 24 hours and decide within 15 days.",
      },
      {
        en: `Questions about this code: ${site.email}.`,
      },
    ],
  },
];

export default async function EthicsPage({ params }: PageParams) {
  const locale = await resolveLocale(params);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: "Home", path: "/" },
          { name: "Code of ethics", path: "/ethics" },
        ])}
      />
      <LegalPage
        locale={locale}
        eyebrow="Code of ethics"
        title="The standards we report by."
        lede="The rules our newsroom follows, the national codes they rest on, and how you can hold us to them."
        updated="28 December 2026"
        clauses={clauses}
      />
    </>
  );
}
