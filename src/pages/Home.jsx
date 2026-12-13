import { Link } from 'react-router-dom'
import { PROJECTS, SERVICES } from '../data/content'
import { Icon, Stars } from '../components/Icons'
import {
  Button,
  Picture,
  SectionHeading,
  StatStrip,
} from '../components/UI'
import { TestimonialCarousel } from '../components/TestimonialCarousel'
import { ContactCTA } from '../components/ContactCTA'
import { HeaderHero } from '../components/HeaderHero'
import ProjectGrid from '../components/ProjectGrid'
import { asset } from '../lib/asset'

const process = [
  {
    step: '01',
    title: 'Site visit & brief',
    text: 'We walk the plot or building with you, check access, services and ground conditions, and confirm what is actually achievable.',
  },
  {
    step: '02',
    title: 'Itemised quote',
    text: 'A bill of quantities split by labour, material, plant and preliminaries, with exclusions listed separately. Fixed sum, written contract.',
  },
  {
    step: '03',
    title: 'Build & report',
    text: 'A named site manager, daily diary, weekly photo updates and monthly cost reports. Milestone payments only, after inspection.',
  },
  {
    step: '04',
    title: 'Handover & warranty',
    text: 'Snag list closed and signed before final payment, as-built files handed over, and warranties registered in your name.',
  },
]

export default function Home() {
  return (
    <>
      <HeaderHero />

      {/* ------------------------------------------------------- TRUST STRIP */}
      <section className="border-b border-[var(--line)] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <StatStrip
            items={[
              ['120+', 'Projects completed'],
              ['47', 'Counties served'],
              ['48 hrs', 'Quote turnaround'],
              ['10 yr', 'Structural warranty'],
            ]}
          />
        </div>
      </section>

      {/* ----------------------------------------------------------- SERVICES */}
      <section id="services" className="bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="What we build"
              title="Three disciplines, one accountable contractor"
              intro="Residential, commercial and renovation work — each run to the same standard of documentation, inspection and reporting."
            />
            <Button to="/services" variant="outline" className="shrink-0">
              All services
            </Button>
          </div>

          <div className="mt-12 grid gap-px bg-[var(--line)] md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <article key={s.id} className="group relative flex flex-col bg-white p-6 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center bg-[var(--navy)] text-white transition-colors group-hover:bg-[var(--amber)] group-hover:text-[var(--navy)]">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <span className="font-display text-[11px] tracking-[0.2em] text-[var(--line)]">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[19px] font-bold uppercase leading-[1.15] tracking-[0.01em] text-[var(--navy)]">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-[1.65] text-[var(--steel)]">
                  {s.summary}
                </p>
                <Link
                  to={`/services#${s.id}`}
                  className="mt-6 inline-flex items-center gap-2 self-start border-t border-[var(--line)] pt-4 font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--navy)] transition-colors hover:text-[var(--amber)]"
                >
                  Learn more
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- ABOUT */}
      <section className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 lg:items-center">
            <div className="lg:col-span-6">
              <div className="relative">
                <Picture
                  src={asset('/images/about-team.jpg')}
                  alt="Ambush Contractors site team in hard hats reviewing technical drawings on a construction site"
                  className="aspect-[4/3] w-full object-cover"
                  width="1200"
                  height="654"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Who we are"
                title="A contractor that finishes what it starts"
                intro="We are a site-led contractor, not a brokerage. Our own site managers, foremen and trades run the work, which is why our programmes hold and our final accounts stay close to the contract sum."
              />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  'Fixed-price written contracts',
                  'Milestone payments after inspection',
                  'Weekly photo and progress reports',
                  'All operatives statutory registered',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <Icon
                      name="checkCircle"
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--amber)]"
                    />
                    <span className="text-[14px] leading-[1.55] text-[var(--ink)]">
                      {t}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/about" variant="dark">
                  More about us
                </Button>
                <Button to="/standards" variant="outline" withArrow={false}>
                  Our standards
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- PROCESS */}
      <section className="relative overflow-hidden bg-[var(--navy)] text-white">
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-24">
          <SectionHeading
            eyebrow="How we work"
            title="Four stages, no surprises"
            tone="light"
            intro="The same sequence on a KSh 800,000 renovation and a KSh 40M commercial block."
          />
          <ol className="mt-12 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="relative bg-[var(--navy)] p-6 sm:p-7">
                <span className="font-display text-[34px] font-bold leading-none text-white/15">
                  {p.step}
                </span>
                <h3 className="mt-4 font-display text-[15px] font-semibold uppercase tracking-[0.1em] text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-white/55">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------------------------------------------------- PROJECTS */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Recent work"
              title="Every project, design to handover"
              intro="3D design, the build under construction, then the finished work. Three stages for each project, all handed over with a closed snag list."
            />
            <Button to="/projects" variant="outline" className="shrink-0">
              Full gallery
            </Button>
          </div>

          {/* same card grid as the Projects page, four at a time — add or remove
              projects in data/content.js and this follows automatically */}
          <div className="mt-12">
            <ProjectGrid projects={PROJECTS} initial={4} step={4} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ TESTIMONIALS */}
      <section className="bg-[var(--paper)] border-y border-[var(--line)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Client reviews"
              title="What our clients say"
              intro="Reviews rotate automatically — or pick a client on the left."
            />
            <div className="flex items-center gap-3">
              <Stars rating={5} className="h-4 w-4" />
              <span className="font-display text-[11px] uppercase tracking-[0.16em] text-[var(--steel)]">
                4.9 average · 38 reviews
              </span>
            </div>
          </div>
          <div className="mt-10">
            <TestimonialCarousel tone="light" />
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
