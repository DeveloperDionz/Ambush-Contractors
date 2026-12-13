import { useEffect, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import {
  Button,
  PageHero,
  SectionHeading,
  BlueprintDivider,
} from '../components/UI'
import { ContactCTA, RelatedLinks } from '../components/ContactCTA'
import { Icon } from '../components/Icons'
import { SERVICES, PROJECT_CATEGORIES } from '../data/content'

export default function Services() {
  const { hash } = useLocation()
  const [params, setParams] = useSearchParams()
  const [tab, setTab] = useState('All')

  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 110
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }, [hash])

  const setCategory = (c) => {
    setTab(c)
    const next = new URLSearchParams(params)
    if (c === 'All') next.delete('category')
    else next.set('category', c)
    setParams(next, { replace: true })
  }

  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Residential · Commercial · Renovation"
        title="Services built around how you actually use the building"
        intro="Three core disciplines, one standard of documentation. Every job starts with a site visit and a written, itemised quote."
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Button to="/contact" variant="primary">
            Request a quote
          </Button>
        </div>
      </PageHero>

      {/* service cards */}
      <section className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid gap-px bg-[var(--line)] lg:grid-cols-3">
            {SERVICES.map((s) => (
              <article
                key={s.id}
                className="group flex flex-col bg-white p-6 sm:p-8"
              >
                <span className="grid h-14 w-14 place-items-center bg-[var(--navy)] text-white transition-colors duration-200 group-hover:bg-[var(--amber)] group-hover:text-[var(--navy)]">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <p className="mt-6 font-display text-[10px] uppercase tracking-[0.22em] text-[var(--amber)]">
                  {s.category}
                </p>
                <h2 className="mt-2 font-display text-[21px] font-bold uppercase leading-[1.12] tracking-[0.01em] text-[var(--navy)]">
                  {s.title}
                </h2>
                <p className="mt-3 flex-1 text-[14.5px] leading-[1.65] text-[var(--steel)]">
                  {s.summary}
                </p>
                <dl className="mt-5 border-t border-[var(--line)] pt-4">
                  <dt className="font-display text-[10px] uppercase tracking-[0.2em] text-[var(--steel)]">
                    Typical programme
                  </dt>
                  <dd className="mt-1 font-display text-[14px] font-semibold text-[var(--navy)]">
                    {s.timeline}
                  </dd>
                </dl>
                <a
                  href={`#${s.id}`}
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-[var(--navy)] px-5 py-3.5 font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--amber)] hover:text-[var(--navy)]"
                >
                  Learn more
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* detail blocks */}
      {SERVICES.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`scroll-mt-28 border-t border-[var(--line)] ${
            i % 2 === 1 ? 'bg-[var(--paper)]' : 'bg-white'
          }`}
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[var(--steel)]">
                  Service 0{i + 1}
                </p>
                <h2 className="mt-4 font-display text-[28px] font-bold uppercase leading-[1.06] tracking-[-0.015em] text-[var(--navy)] sm:text-[36px]">
                  {s.title}
                </h2>
                <div className="mt-6">
                  <BlueprintDivider label={`${s.category} works`} />
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-4">
                  <div className="border border-[var(--line)] bg-white p-4">
                    <dt className="font-display text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                      Programme
                    </dt>
                    <dd className="mt-1.5 font-display text-[14px] font-semibold text-[var(--navy)]">
                      {s.timeline}
                    </dd>
                  </div>
                  <div className="border border-[var(--line)] bg-white p-4">
                    <dt className="font-display text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                      Payment
                    </dt>
                    <dd className="mt-1.5 font-display text-[14px] font-semibold text-[var(--navy)]">
                      Milestone based
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="lg:col-span-7">
                <p className="text-[15.5px] leading-[1.7] text-[var(--ink)]">
                  {s.description}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <Icon
                        name="check"
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--amber)]"
                      />
                      <span className="text-[14px] leading-[1.55] text-[var(--ink)]">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to="/contact" variant="primary" withArrow>
                    Quote this service
                  </Button>
                  <Button to="/projects" variant="outline" withArrow={false}>
                    See related projects
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* filterable cross-link strip */}
      <section className="bg-white border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <SectionHeading
            eyebrow="Browse by type"
            title="Filter our completed work"
            intro="Pick a category to jump into the project gallery."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={tab === c}
                className={`border px-4 py-2.5 font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  tab === c
                    ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                    : 'border-[var(--line)] text-[var(--navy)] hover:border-[var(--navy)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mt-6">
            <Button to={tab === 'All' ? '/projects' : `/projects?category=${tab}`} variant="dark">
              Open the gallery
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[var(--paper)] border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <RelatedLinks
            links={[
              {
                title: 'Our standards',
                text: 'NCA registration, ISO certifications and the licences behind every contract.',
                to: '/standards',
                icon: 'shield',
              },
              {
                title: 'Client FAQ',
                text: 'Payment schedules, programme timelines and warranty terms answered.',
                to: '/standards#faq',
                icon: 'document',
              },
              {
                title: 'Talk to us',
                text: 'Office, phone, WhatsApp and a quote form that reaches a human.',
                to: '/contact',
                icon: 'phone',
              },
            ]}
          />
        </div>
      </section>

      <ContactCTA
        title="Ready to price your project?"
        intro="Tell us the scope and location, and we will schedule a site visit within two working days and issue an itemised quote."
      />
    </>
  )
}
