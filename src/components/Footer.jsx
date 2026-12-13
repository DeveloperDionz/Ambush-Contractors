import { Link } from 'react-router-dom'
import { COMPANY, NAV_LINKS, whatsappLink } from '../data/site'
import { Icon } from './Icons'
import { asset } from '../lib/asset'

const serviceLinks = [
  ['Residential construction', '/services#residential'],
  ['Commercial construction', '/services#commercial'],
  ['Renovation & fit-out', '/services#renovation'],
  ['Design & build', '/services'],
]

export function Footer() {
  return (
    <footer className="bg-[var(--navy)] text-white">
      <div className="relative">
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-16">
          <div className="grid gap-10 lg:gap-12 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <img
                  src={asset('/images/logo-mark.png')}
                  alt=""
                  className="h-11 w-auto shrink-0"
                  width="400"
                  height="235"
                  aria-hidden="true"
                />
                <span className="leading-none">
                  <span className="block font-display font-extrabold uppercase tracking-[0.08em] text-[19px]">
                    Ambush
                  </span>
                  <span className="mt-1 block font-display text-[10px] uppercase tracking-[0.22em] text-white/55">
                    Contractors &amp; Builders
                  </span>
                </span>
              </div>
              <p className="mt-5 max-w-sm text-[14.5px] leading-[1.7] text-white/60">
                A building contractor  delivering
                residential, commercial and renovation works countrywide priced
                honestly, programmed properly and finished.
              </p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with Ambush Contractors on WhatsApp at ${COMPANY.phoneDisplay}`}
                className="mt-6 inline-flex items-center gap-2 border border-white/25 px-4 py-3 font-display text-[11.5px] uppercase tracking-[0.12em] text-white hover:border-[var(--amber)] hover:text-[var(--amber)] transition-colors"
              >
                <Icon name="whatsapp" className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>

            <nav aria-label="Footer navigation" className="lg:col-span-2">
              <h2 className="font-display text-[11px] uppercase tracking-[0.24em] text-white/40">
                Pages
              </h2>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="text-[14px] text-white/70 hover:text-[var(--amber)] transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Services navigation" className="lg:col-span-3">
              <h2 className="font-display text-[11px] uppercase tracking-[0.24em] text-white/40">
                Services
              </h2>
              <ul className="mt-4 space-y-2.5">
                {serviceLinks.map(([label, to]) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-[14px] text-white/70 hover:text-[var(--amber)] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <h2 className="mt-8 font-display text-[11px] uppercase tracking-[0.24em] text-white/40">
                Compliance
              </h2>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link
                    to="/standards"
                    className="text-[14px] text-white/70 hover:text-[var(--amber)] transition-colors"
                  >
                    Certifications & licences
                  </Link>
                </li>
                <li>
                  <Link
                    to="/standards#faq"
                    className="text-[14px] text-white/70 hover:text-[var(--amber)] transition-colors"
                  >
                    Client FAQ
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="lg:col-span-3">
              <h2 className="font-display text-[11px] uppercase tracking-[0.24em] text-white/40">
                Office
              </h2>
              <address className="mt-4 not-italic text-[14px] leading-[1.75] text-white/70">
                {COMPANY.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a
                    href={`tel:${COMPANY.phoneHref}`}
                    className="flex items-center gap-2 text-white hover:text-[var(--amber)]"
                  >
                    <Icon name="phone" className="w-4 h-4 text-[var(--amber)]" />
                    {COMPANY.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="flex items-center gap-2 text-white/70 hover:text-[var(--amber)]"
                  >
                    <Icon name="mail" className="w-4 h-4 text-[var(--amber)]" />
                    {COMPANY.email}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-white/70">
                  <Icon name="clock" className="mt-0.5 w-4 h-4 shrink-0 text-[var(--amber)]" />
                  {COMPANY.hours}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 pb-14 sm:flex-row sm:items-center sm:justify-between sm:pb-0">
            <p className="font-display text-[11px] uppercase tracking-[0.16em] text-white/40">
              © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
            </p>
            <p className="font-display text-[11px] uppercase tracking-[0.16em] text-white/40">
              NCA-1 Registered · Building countrywide
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
