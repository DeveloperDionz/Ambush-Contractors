import { Link } from 'react-router-dom'
import { COMPANY } from '../data/site'
import { Icon } from './Icons'
import { Button, Eyebrow } from './UI'

export function ContactCTA({
  title = 'Have a project on the drawings?',
  intro = 'Send us the scope, the location and your target date. You will get a site visit within 48 hours and an itemised quote — no obligation, no vague square-metre rates.',
}) {
  return (
    <section className="relative overflow-hidden bg-[var(--navy-800)] text-white">
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Eyebrow tone="light">Next step</Eyebrow>
            <h2 className="mt-4 font-display font-bold uppercase leading-[1.05] tracking-[-0.02em] text-[30px] sm:text-[40px] lg:text-[48px] text-balance">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-[15.5px] leading-[1.65] text-white/60">
              {intro}
            </p>
          </div>
          <div className="lg:col-span-5 lg:pl-10">
            <div className="flex flex-col gap-3">
              <Button to="/contact" variant="primary">
                Request a quote
              </Button>
              <a
                href={`tel:${COMPANY.phoneHref}`}
                className="group inline-flex items-center justify-between gap-3 border border-white/20 px-6 py-4 font-display text-[13px] font-semibold uppercase tracking-[0.02em] text-white transition-colors hover:border-white/60 hover:bg-white/5"
              >
                <span className="flex items-center gap-3">
                  <Icon name="phone" className="w-4 h-4 text-[var(--amber)]" />
                  Call {COMPANY.phoneDisplay}
                </span>
                <Icon
                  name="arrow"
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <p className="mt-1 flex items-start gap-2 text-[13px] leading-[1.6] text-white/45">
                <Icon name="pin" className="mt-0.5 w-4 h-4 shrink-0 text-white/40" />
                {COMPANY.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function RelatedLinks({ links }) {
  return (
    <div className="grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
      {links.map(({ title, text, to, icon }) => (
        <Link
          key={to + title}
          to={to}
          className="group bg-white p-6 transition-colors hover:bg-[var(--paper)]"
        >
          <span className="grid h-10 w-10 place-items-center bg-[var(--navy)] text-white">
            <Icon name={icon} className="w-5 h-5" />
          </span>
          <h3 className="mt-4 font-display text-[15px] font-semibold uppercase tracking-[0.06em] text-[var(--navy)]">
            {title}
          </h3>
          <p className="mt-2 text-[14px] leading-[1.6] text-[var(--steel)]">{text}</p>
          <span className="mt-4 inline-flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.16em] text-[var(--amber)]">
            Open
            <Icon
              name="arrow"
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      ))}
    </div>
  )
}
