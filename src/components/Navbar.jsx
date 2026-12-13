import { Link, NavLink } from 'react-router-dom'
import { COMPANY, NAV_LINKS } from '../data/site'
import { Icon } from './Icons'
import { asset } from '../lib/asset'

const linkCls = ({ isActive }) =>
  `relative whitespace-nowrap px-1.5 py-2 font-display text-[10px] uppercase tracking-[0.05em] transition-colors xl:px-2.5 xl:text-[11px] xl:tracking-[0.12em] ${
    isActive ? 'text-[var(--amber)]' : 'text-white/70 hover:text-white'
  }`

const pillCls = ({ isActive }) =>
  `whitespace-nowrap rounded-[3px] border px-2.5 py-1.5 font-display text-[10px] uppercase tracking-[0.12em] transition-colors ${
    isActive
      ? 'border-[var(--amber)] bg-[var(--amber)] text-[var(--navy)]'
      : 'border-white/15 text-white/75 hover:border-[var(--amber)] hover:text-[var(--amber)]'
  }`

export function Navbar() {
  return (
    <header className="sticky top-0 z-50">
      {/* utility bar */}
      <div className="hidden bg-[var(--navy-800)] text-white/70 border-b border-white/10 sm:block">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8 py-2 font-display text-[11px] uppercase tracking-[0.16em]">
          <p className="flex items-center gap-2">
            <Icon name="pin" className="w-3.5 h-3.5 text-[var(--amber)]" />
            {COMPANY.address}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${COMPANY.phoneHref}`}
              className="flex items-center gap-2 hover:text-white"
            >
              <Icon name="phone" className="w-3.5 h-3.5 text-[var(--amber)]" />
              {COMPANY.phoneDisplay}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hidden md:flex items-center gap-2 hover:text-white"
            >
              <Icon name="mail" className="w-3.5 h-3.5 text-[var(--amber)]" />
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      {/* main bar */}
      <div className="bg-[var(--navy)] text-white shadow-[0_10px_30px_-16px_rgba(0,0,0,0.6)]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <div className="flex h-14 items-center justify-between gap-3">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2.5"
              aria-label={`${COMPANY.name} — home`}
            >
              <img
                src={asset('/images/logo-mark.png')}
                alt=""
                className="h-7 w-auto shrink-0 sm:h-8"
                width="400"
                height="235"
                aria-hidden="true"
              />
              <span className="leading-none">
                <span className="block font-display font-extrabold uppercase tracking-[0.08em] text-[13px] sm:text-[15px]">
                  Ambush
                </span>
                <span className="mt-0.5 block font-display text-[7.5px] uppercase tracking-[0.16em] text-white/50 sm:mt-1 sm:text-[9px] sm:tracking-[0.2em]">
                  Contractors &amp; Builders
                </span>
              </span>
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={linkCls}
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className={`absolute inset-x-2 -bottom-0.5 h-0.5 ${
                          isActive ? 'bg-[var(--amber)]' : 'bg-transparent'
                        }`}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={`tel:${COMPANY.phoneHref}`}
                className="hidden items-center whitespace-nowrap border border-white/20 px-3 py-2 font-display text-[11px] uppercase tracking-[0.1em] text-white/85 hover:border-white/50 xl:flex"
              >
                {COMPANY.phoneDisplay}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[var(--amber)] px-2.5 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--navy)] transition-colors hover:bg-[var(--amber-dark)] sm:gap-2 sm:px-4 sm:text-[11px]"
              >
                <span className="hidden sm:inline">Request a quote</span>
                <span className="sm:hidden">Quote</span>
                <Icon name="arrow" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* every page link, always visible below lg */}
          <nav
            aria-label="Main (compact)"
            className="flex flex-wrap items-center gap-1.5 pb-2.5 lg:hidden"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={pillCls}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
