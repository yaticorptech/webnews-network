import { JsonLd } from "@/components/ui/primitives";
import { LegalPage, type LegalClause } from "@/components/ui/LegalPage";
import { site } from "@/content/site";
import { pageMetadata, resolveLocale, type PageParams } from "@/lib/page";
import { breadcrumbJsonLd } from "@/lib/seo";

export const generateMetadata = pageMetadata({
  path: "/cookies",
  title: { en: "Cookie notice" },
  description: {
    en: "The cookies and local storage this website uses, what each one is for, and how to control them.",
  },
});

/** DRAFT — keep this list in step with what the site actually stores. */
const clauses: LegalClause[] = [
  {
    heading: { en: "1. What this notice covers" },
    body: [
      {
        en: "This notice explains the cookies and similar browser storage used on this website. It should be read with our Privacy Policy, which explains how we handle personal data more generally.",
      },
    ],
  },
  {
    heading: { en: "2. What we store on your device" },
    body: [
      {
        en: "Language preference — a cookie named NEXT_LOCALE records the language you chose so that pages open in it. It lasts one year.",
      },
      {
        en: "Colour theme — an entry named webnews-theme in your browser's local storage records whether you chose the light or dark theme. It stays until you clear it.",
      },
      {
        en: "Both are strictly functional. Neither identifies you, and neither is shared with anyone.",
      },
    ],
  },
  {
    heading: { en: "3. What we do not use" },
    body: [
      {
        en: "This website sets no advertising cookies, and we do not allow third-party tracking pixels or cross-site trackers. If we introduce analytics or any other feature that relies on cookies, it will be listed here first and, where the law requires, we will ask for your consent before it is set.",
      },
    ],
  },
  {
    heading: { en: "4. Other WebNews services" },
    body: [
      {
        en: "Services that require you to sign in, such as an advertiser account, may set a session cookie that keeps you signed in. Those cookies are necessary for the service to work.",
      },
    ],
  },
  {
    heading: { en: "5. Links to other sites" },
    body: [
      {
        en: "Our pages link to social networks and other websites. Those sites set their own cookies once you visit them, under their own policies; we do not control them.",
      },
    ],
  },
  {
    heading: { en: "6. Your choices" },
    body: [
      {
        en: "You can block or delete cookies and local storage in your browser settings. If you do, the site still works — it simply forgets your language and theme and goes back to the defaults.",
      },
    ],
  },
  {
    heading: { en: "7. Changes and contact" },
    body: [
      {
        en: `We update this notice whenever what we store changes, and show the date at the top of the page. Questions: ${site.email}.`,
      },
    ],
  },
];

export default async function CookiesPage({ params }: PageParams) {
  const locale = await resolveLocale(params);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: "Home", path: "/" },
          { name: "Cookie notice", path: "/cookies" },
        ])}
      />
      <LegalPage
        locale={locale}
        eyebrow="Cookie notice"
        title="Two small things, both for you."
        lede="This site remembers your language and your colour theme. That is all it stores in your browser."
        updated="28 December 2026"
        clauses={clauses}
      />
    </>
  );
}
