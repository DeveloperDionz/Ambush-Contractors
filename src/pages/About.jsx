import { Link } from 'react-router-dom'
import { Button, PageHero, Picture, SectionHeading, StatStrip } from '../components/UI'
import { ContactCTA } from '../components/ContactCTA'
import { Icon } from '../components/Icons'
import { COMPANY } from '../data/site'
import { asset } from '../lib/asset'

const values = [
  {
    icon: 'ruler',
    title: 'Price what we can build',
    text: 'We quote from drawings and a site visit, not from a phone description. If a budget will not cover the brief, we say so before you sign.',
  },
  {
    icon: 'shield',
    title: 'Safety is not negotiable',
    text: 'PPE, edge protection and hoarding are issued by us. Every operative is inducted before starting and briefed daily.',
  },
  {
    icon: 'document',
    title: 'Everything is written down',
    text: 'Contract, programme, site diary, variation orders, snag list. If it is not in writing, it did not happen on an Ambush site.',
  },
  {
    icon: 'users',
    title: 'One accountable lead',
    text: 'A named site manager owns your project from mobilisation to handover, and answers the phone directly.',
  },
]

const timeline = [
  ['Start', 'A renovation crew', 'Began as a three-person renovation crew, then grew into full new-build contracts.'],
  ['Growth', 'NCA registration', 'Registered with the National Construction Authority and moved into full new-build residential contracts.'],
  ['Expansion', 'First commercial block', 'Delivered a three-storey commercial building and added structural steel capability.'],
  ['Systems', 'ISO-aligned quality and safety', 'Formalised quality and health & safety documentation across all sites.'],
  ['In-house', 'Design & build', 'Brought design coordination in-house so clients deal with one contract instead of five consultants.'],
  ['Today', '120+ projects', 'Operating countrywide with a permanent site team and our own plant.'],
]

const team = [
  ['Site management', '2 senior site managers, 4 foremen', 'Full-time on active sites'],
  ['Trades', 'Masonry, steel fixing, carpentry, finishing', 'Directly engaged, statutory registered'],
  ['Technical', 'Structural engineer, quantity surveyor', 'Engaged per project and by contract'],
  ['Support', 'Safety officer, stores & procurement', 'Shared across concurrent sites'],
]

export default function About() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Building countrywide · NCA-1 registered"
        title="A site-led contractor, not a middleman"
        intro="Ambush Contractors and Builders Ltd employs its own site managers, foremen and trades. That is the difference between a programme that holds and one that keeps moving."
      />

      <section className="bg-white border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <StatStrip
            items={[
              ['NCA-1', 'Building contractor'],
              ['120+', 'Projects completed'],
              ['32', 'Permanent staff & operatives'],
              ['47', 'Counties covered'],
            ]}
          />
        </div>
      </section>

      {/* story */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 lg:items-center">
            <div className="lg:col-span-6">
              <Picture
                src={asset('/images/about-team.jpg')}
                alt="Ambush Contractors site team reviewing structural drawings on a Kenyan construction site"
                className="aspect-[4/3] w-full object-cover"
                width="1200"
                height="654"
              />
            </div>
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our story"
                title="Started from one office. Now building countrywide."
                intro="We started out on renovation and extension work on residential plots. Clients kept asking us to take on the next stage, then the whole build — so we built the systems to do that properly, and then took them across the country."
              />
              <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[var(--ink)]">
                <p>
                  Today we deliver residential, commercial and renovation contracts
                  countrywide. Around two thirds of our work comes from repeat clients or
                  referrals, which is the number we pay most attention to.
                </p>
                <p>
                  Our office and yard are on Kiambu Road, before Kiambu Polytechnic — a
                  working office, so you can see materials and meet the site team before you
                  commit to anything. Projects are run on site wherever you are building.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact" variant="primary">
                  Request a quote
                </Button>
                <Button to="/standards" variant="outline" withArrow={false}>
                  See our certifications
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="bg-[var(--navy)] text-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <SectionHeading
            eyebrow="How we operate"
            title="Four commitments we are judged on"
            tone="light"
            intro="These are the things clients tell us they could not get from other contractors."
          />
          <div className="mt-12 grid gap-px bg-white/15 sm:grid-cols-2">
            {values.map((v) => (
              <article key={v.title} className="bg-[var(--navy)] p-6 sm:p-8">
                <span className="grid h-11 w-11 place-items-center border border-white/20 text-[var(--amber)]">
                  <Icon name={v.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-[16px] font-semibold uppercase tracking-[0.08em] text-white">
                  {v.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-white/60">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="bg-[var(--paper)] border-y border-[var(--line)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <SectionHeading
            eyebrow="Track record"
            title="How the company grew, stage by stage"
            intro="A short history of the company and the capability we added along the way."
          />
          <ol className="mt-12 border-l-2 border-[var(--navy)]/15">
            {timeline.map(([year, title, text]) => (
              <li key={year} className="relative grid gap-2 pb-8 pl-6 last:pb-0 sm:grid-cols-[110px_1fr] sm:gap-6 sm:pl-8">
                <span
                  className="absolute -left-[7px] top-1.5 h-3 w-3 bg-[var(--amber)]"
                  aria-hidden="true"
                />
                <span className="font-display text-[15px] font-bold text-[var(--navy)]">
                  {year}
                </span>
                <div>
                  <h3 className="font-display text-[15px] font-semibold uppercase tracking-[0.06em] text-[var(--navy)]">
                    {title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-[14px] leading-[1.6] text-[var(--steel)]">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* team */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <SectionHeading
            eyebrow="The team"
            title="Who is actually on your site"
            intro="We do not sub-contract the whole job to an unknown crew. Here is how the team is structured."
          />
          <dl className="mt-10 grid gap-px bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {team.map(([role, detail, note]) => (
              <div key={role} className="bg-white p-6">
                <dt className="font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-[var(--navy)]">
                  {role}
                </dt>
                <dd className="mt-2 text-[14px] leading-[1.6] text-[var(--ink)]">{detail}</dd>
                <dd className="mt-3 border-t border-[var(--line)] pt-3 font-display text-[10.5px] uppercase tracking-[0.16em] text-[var(--steel)]">
                  {note}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-[14px] text-[var(--steel)]">
            Want to meet the team? Visit the office on{' '}
            <Link to="/contact" className="text-[var(--navy)] underline decoration-[var(--amber)] decoration-2 underline-offset-2">
              {COMPANY.address}
            </Link>
            .
          </p>
        </div>
      </section>

      <ContactCTA
        title="Work with a contractor you can visit"
        intro="Our office and yard are on Kiambu Road, before Kiambu Polytechnic. Come and see the operation, or ask us to come to your site."
      />
    </>
  )
}
