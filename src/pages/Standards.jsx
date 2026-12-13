import { useEffect, useState } from 'react'
import { Button, PageHero, SectionHeading, StatStrip, BlueprintDivider } from '../components/UI'
import { ContactCTA, RelatedLinks } from '../components/ContactCTA'
import { Icon } from '../components/Icons'
import {
  CERTIFICATIONS,
  LICENSES,
  MEMBERSHIPS,
  COMMITMENTS,
  FAQS,
} from '../data/standards'

function AccordionItem({ item, open, onToggle }) {
  return (
    <li className="border-b border-[var(--line)] last:border-b-0">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${item.id}-panel`}
          id={`${item.id}-button`}
          className="flex w-full items-start justify-between gap-4 py-5 text-left"
        >
          <span className="flex items-start gap-3">
            <Icon
              name={open ? 'checkCircle' : 'plus'}
              className={`mt-0.5 h-5 w-5 shrink-0 ${
                open ? 'text-[var(--amber)]' : 'text-[var(--steel)]'
              }`}
            />
            <span>
              <span className="block font-display text-[10px] uppercase tracking-[0.2em] text-[var(--steel)]">
                {item.tag}
              </span>
              <span className="mt-1 block font-display text-[15.5px] font-semibold leading-[1.35] text-[var(--navy)] sm:text-[17px]">
                {item.q}
              </span>
            </span>
          </span>
          <span
            className={`mt-1 grid h-7 w-7 shrink-0 place-items-center border ${
              open
                ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                : 'border-[var(--line)] text-[var(--navy)]'
            }`}
            aria-hidden="true"
          >
            <Icon name={open ? 'minus' : 'plus'} className="h-3.5 w-3.5" />
          </span>
        </button>
      </h3>
      <div
        id={`${item.id}-panel`}
        role="region"
        aria-labelledby={`${item.id}-button`}
        hidden={!open}
        className="pb-6 pl-8 pr-10"
      >
        <p className="text-[14.5px] leading-[1.75] text-[var(--ink)]">{item.a}</p>
      </div>
    </li>
  )
}

export default function Standards() {
  const [openId, setOpenId] = useState('payment')

  useEffect(() => {
    if (window.location.hash !== '#faq') return
    const t = window.setTimeout(() => {
      const el = document.getElementById('faq')
      if (el) {
        window.scrollTo({
          top: el.getBoundingClientRect().top + window.scrollY - 110,
          behavior: 'smooth',
        })
      }
    }, 120)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <>
      <PageHero
        crumb="Our Standards"
        eyebrow="Certifications · Licences · Memberships"
        title="Our standards"
        intro="Registration, insurance and safety documentation you can inspect before you sign a contract. Copies are issued with every tender and available at our office."
      >
        <div className="mt-6 flex flex-wrap gap-2">
          <Button to="/contact" variant="primary">
            Request documentation
          </Button>
        </div>
      </PageHero>

      <section className="border-b border-[var(--line)] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <StatStrip
            items={[
              ['NCA-1', 'Building contractor'],
              ['2 × ISO', '9001 & 45001'],
              ['10 yr', 'Structural warranty'],
              ['0', 'Lost-time injuries 2025'],
            ]}
          />
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <SectionHeading
            eyebrow="Certifications"
            title="Registered, audited and insured"
            intro="These are the credentials that let us tender for public and private work — and the ones your bank or funder will ask for."
          />
          <div className="mt-10 grid gap-px bg-[var(--line)] sm:grid-cols-2">
            {CERTIFICATIONS.map((c) => (
              <article key={c.name} className="flex gap-4 bg-white p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-[var(--navy)] text-white">
                  <Icon name="award" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-[15.5px] font-bold uppercase leading-[1.25] tracking-[0.02em] text-[var(--navy)]">
                    {c.name}
                  </h3>
                  <p className="mt-1 font-display text-[10.5px] uppercase tracking-[0.18em] text-[var(--amber)]">
                    {c.body}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--ink)]">{c.note}</p>
                  <p className="mt-2 font-display text-[11px] tracking-[0.06em] text-[var(--steel)]">
                    {c.ref}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LICENSES + MEMBERSHIPS */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Licences & cover"
                title="Statutory paperwork"
                size="sm"
                intro="Held on file and issued as part of your contract pack."
              />
              <ul className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {LICENSES.map((l) => (
                  <li key={l.name} className="flex items-start gap-3 py-4">
                    <Icon
                      name="checkCircle"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--amber)]"
                    />
                    <div>
                      <p className="font-display text-[14px] font-semibold text-[var(--navy)]">
                        {l.name}
                      </p>
                      <p className="mt-0.5 text-[13.5px] leading-[1.6] text-[var(--ink)]">
                        {l.body}
                      </p>
                      <p className="mt-1 font-display text-[10.5px] uppercase tracking-[0.14em] text-[var(--steel)]">
                        {l.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading
                eyebrow="Memberships"
                title="Industry bodies"
                size="sm"
                intro="We are bound by the codes of conduct of the bodies we belong to."
              />
              <ul className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {MEMBERSHIPS.map((m) => (
                  <li key={m.name} className="flex items-start gap-3 py-4">
                    <Icon name="users" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--amber)]" />
                    <div>
                      <p className="font-display text-[14px] font-semibold leading-[1.4] text-[var(--navy)]">
                        {m.name}
                      </p>
                      <p className="mt-0.5 text-[13.5px] leading-[1.6] text-[var(--ink)]">
                        {m.body}
                      </p>
                      <p className="mt-1 font-display text-[10.5px] uppercase tracking-[0.14em] text-[var(--steel)]">
                        {m.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COMMITMENTS */}
      <section className="bg-[var(--navy)] text-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="On every site"
                title="What our standards look like in practice"
                tone="light"
                intro="Certificates are worth nothing if the site does not match them. These are non-negotiable on an Ambush site."
              />
            </div>
            <div className="lg:col-span-7">
              <ul className="grid gap-px bg-white/15 sm:grid-cols-2">
                {COMMITMENTS.map((c) => (
                  <li key={c} className="flex items-start gap-3 bg-[var(--navy)] p-5">
                    <Icon name="check" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--amber)]" />
                    <span className="text-[14px] leading-[1.6] text-white/80">{c}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <BlueprintDivider tone="dark" label="Zero-harm policy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-28 bg-[var(--paper)] border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Client FAQ"
                title="Common questions"
                intro="Payment, timelines and warranties — the three things clients ask before signing."
              />
              <div className="mt-6 border border-[var(--line)] bg-white p-5">
                <p className="font-display text-[10px] uppercase tracking-[0.2em] text-[var(--steel)]">
                  Still unsure?
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink)]">
                  Call and ask for the contracts team. We will talk you through the schedule
                  of payments line by line before you commit to anything.
                </p>
                <Button to="/contact" variant="dark" className="mt-4 w-full">
                  Ask a question
                </Button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ul className="border-t border-[var(--line)] bg-white px-5 sm:px-7">
                {FAQS.map((f) => (
                  <AccordionItem
                    key={f.id}
                    item={f}
                    open={openId === f.id}
                    onToggle={() => setOpenId(openId === f.id ? null : f.id)}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14">
          <RelatedLinks
            links={[
              {
                title: 'Our services',
                text: 'Residential, commercial and renovation work — what each includes.',
                to: '/services',
                icon: 'building',
              },
              {
                title: 'Completed projects',
                text: 'Before and after galleries with programmes and outcomes.',
                to: '/projects',
                icon: 'ruler',
              },
              {
                title: 'Request a quote',
                text: 'Scope, location and budget form with a 48-hour site visit.',
                to: '/contact',
                icon: 'document',
              },
            ]}
          />
        </div>
      </section>

      <ContactCTA
        title="Need our compliance pack?"
        intro="We will send our NCA certificates, insurance cover, tax compliance and safety policy as a single PDF for your file or tender."
      />
    </>
  )
}
