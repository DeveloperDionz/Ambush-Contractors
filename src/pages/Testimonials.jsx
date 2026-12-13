import { useState } from 'react'
import { Button, PageHero, Picture, SectionHeading, StatStrip } from '../components/UI'
import { ContactCTA } from '../components/ContactCTA'
import { Icon, Stars } from '../components/Icons'
import { TestimonialCarousel } from '../components/TestimonialCarousel'
import { TESTIMONIALS } from '../data/content'

const ratingBreakdown = [
  [5, 4],
  [4, 1],
  [3, 0],
  [2, 0],
  [1, 0],
]

export default function Testimonials() {
  const [playing, setPlaying] = useState(true)

  return (
    <>
      <PageHero
        crumb="Testimonials"
        eyebrow="Client reviews · 4.9 average"
        title="Reviews from people who let us onto their property"
        intro="Homeowners, developers and operations managers describing what it was actually like to build with us — including the parts that went wrong."
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button to="/contact" variant="primary">
            Request a quote
          </Button>
          <a
            href="https://www.google.com/search?q=Ambush+Contractors+and+Builders+Ltd+reviews"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 border border-white/25 px-5 py-3.5 font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white hover:border-white/60"
          >
            <Icon name="star" className="h-3.5 w-3.5 text-[var(--amber)]" />
            Read Google reviews
          </a>
        </div>
      </PageHero>

      <section className="border-b border-[var(--line)] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <StatStrip
            items={[
              ['4.9', 'Average rating'],
              ['38', 'Written reviews'],
              ['68%', 'Repeat or referred'],
              ['100%', 'Reviews answered'],
            ]}
          />
        </div>
      </section>

      {/* carousel */}
      <section className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Rotating reviews"
              title="Hear it from the client"
              intro="Rotates every seven seconds. Hover or tap to pause, or select a client from the left to jump."
              size="md"
            />
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-pressed={!playing}
              className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap border border-[var(--line)] bg-white px-4 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--navy)] hover:border-[var(--navy)]"
            >
              <Icon name={playing ? 'minus' : 'plus'} className="h-3.5 w-3.5" />
              {playing ? 'Auto-rotate on' : 'Auto-rotate off'}
            </button>
          </div>

          <div className="mt-10">
            <TestimonialCarousel tone="dark" autoplay={playing} />
          </div>
        </div>
      </section>

      {/* all reviews grid */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Summary"
                title="All written reviews"
                size="sm"
              />
              <div className="mt-6 border border-[var(--line)] p-5">
                <div className="flex items-end gap-3">
                  <span className="font-display text-[44px] font-bold leading-none text-[var(--navy)]">
                    4.9
                  </span>
                  <div className="pb-1">
                    <Stars rating={5} className="h-3.5 w-3.5" />
                    <p className="mt-1 font-display text-[10.5px] uppercase tracking-[0.16em] text-[var(--steel)]">
                      38 reviews
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2">
                  {ratingBreakdown.map(([star, count]) => {
                    const pct = Math.round((count / 38) * 100)
                    return (
                      <li key={star} className="flex items-center gap-3">
                        <span className="w-8 font-display text-[11px] text-[var(--steel)]">
                          {star}★
                        </span>
                        <span className="h-1.5 flex-1 bg-[var(--paper)]">
                          <span
                            className="block h-full bg-[var(--amber)]"
                            style={{ width: `${pct}%` }}
                          />
                        </span>
                        <span className="w-8 text-right font-display text-[11px] text-[var(--steel)]">
                          {count}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ul className="grid gap-px bg-[var(--line)]">
                {TESTIMONIALS.map((t) => (
                  <li key={t.id} className="bg-white p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Picture
                          src={t.photo}
                          alt={`${t.name}, ${t.role}`}
                          className="h-11 w-11 object-cover bg-[var(--line)]"
                          width="48"
                          height="48"
                        />
                        <div>
                          <p className="font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--navy)]">
                            {t.name}
                          </p>
                          <p className="text-[12px] text-[var(--steel)]">{t.role}</p>
                        </div>
                      </div>
                      <Stars rating={t.rating} className="h-3.5 w-3.5" />
                    </div>
                    <blockquote className="mt-4 text-[14.5px] leading-[1.7] text-[var(--ink)]">
                      “{t.quote}”
                    </blockquote>
                    <p className="mt-3 font-display text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                      {t.project}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12.5px] leading-[1.6] text-[var(--steel)]">
                Reviews are collected at project handover and published with the client's
                permission. Names and projects are verified against our contract records.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA
        title="Be our next reference"
        intro="Ask us for two references from similar projects before you sign. We will put you in touch directly with previous clients."
      />
    </>
  )
}
