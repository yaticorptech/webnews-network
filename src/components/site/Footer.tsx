import Link from "next/link";
import { Logo } from "./Logo";
import { footerLegalNav, footerNav, site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { t } from "@/i18n/localized";
import type { Dictionary } from "@/i18n/dictionary";

const socialLabels: Record<keyof typeof site.social, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  x: "X",
  linkedin: "LinkedIn",
  youtube: "YouTube",
};

/** Registered office on one line — the footer carries it as a statutory note. */
const registeredOffice = site.address.lines.slice(0, 3).join(", ");

const linkClass = "text-sm text-muted transition-colors hover:text-accent";

export function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const href = (path: string) => `/${locale}${path}`;
  const year = new Date().getFullYear();

  return (
    <footer className="rule-top bg-sunken">
      <div className="shell py-10 md:py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Logo locale={locale} compact />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {dict.footerBlurb}
            </p>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-accent hover:underline"
              >
                {site.email}
              </a>
              <a
                href={`tel:${site.phone.e164}`}
                className="tabular-nums text-muted transition-colors hover:text-accent"
              >
                {site.phone.display}
              </a>
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
              {(
                Object.keys(site.social) as (keyof typeof site.social)[]
              ).map((key) => (
                <li key={key}>
                  <a
                    href={site.social[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 text-xs font-medium text-muted transition-colors hover:text-accent"
                  >
                    {socialLabels[key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3"
          >
            {footerNav.map((group) => (
              <div key={group.label.en}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-strong">
                  {t(group.label, locale)}
                </h2>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          {t(item.label, locale)}
                        </a>
                      ) : (
                        <Link href={href(item.href)} className={linkClass}>
                          {t(item.label, locale)}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Statutory line: registered name, CIN and registered office must be
            visible from the home page, along with the grievance contact once
            one is named. */}
        <p className="mt-8 border-t border-subtle pt-5 text-xs leading-relaxed text-muted">
          <span className="font-semibold text-strong">
            {site.registeredName}
          </span>
          <span className="tabular-nums"> · CIN {site.cin}</span> · Registered
          office: {registeredOffice}
          {site.grievanceOfficer.name
            ? ` · ${site.grievanceOfficer.designation}: ${site.grievanceOfficer.name}`
            : ""}
        </p>

        <div className="mt-4 flex flex-col gap-3 border-t border-subtle pt-4 text-xs text-muted lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          <p className="shrink-0 py-1">
            © {year} {site.legalName}. {dict.footerRights}
          </p>
          <nav aria-label={dict.legal}>
            <ul className="flex flex-wrap gap-x-4 gap-y-0.5 lg:justify-end">
              {footerLegalNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={href(item.href)}
                    className="inline-block py-1 transition-colors hover:text-accent"
                  >
                    {t(item.label, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
