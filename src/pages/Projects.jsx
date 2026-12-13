import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ContactCTA } from '../components/ContactCTA'
import ProjectGrid from '../components/ProjectGrid'
import { PROJECTS, PROJECT_CATEGORIES } from '../data/content'

export default function Projects() {
  const [params, setParams] = useSearchParams()

  // The URL is the single source of truth for the active filter.
  const param = params.get('category')
  const filter = param && PROJECT_CATEGORIES.includes(param) ? param : 'All'

  const applyFilter = (c) => {
    const next = new URLSearchParams(params)
    if (c === 'All') next.delete('category')
    else next.set('category', c)
    setParams(next, { replace: true })
  }

  const filtered = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <>
      <section className="bg-[var(--navy)]">
        <div className="mx-auto max-w-[1240px] px-5 pb-10 pt-12 sm:px-8 sm:pb-12 sm:pt-16">
          <p className="font-display text-[10px] uppercase tracking-[0.22em] text-white/45">
            Home / Projects
          </p>
          <h1 className="mt-4 font-display text-[clamp(28px,5vw,46px)] font-extrabold uppercase leading-[0.98] tracking-[-0.01em] text-white">
            Projects
          </h1>
          <p className="mt-3 max-w-[560px] text-[14.5px] leading-[1.6] text-white/70">
            Each job in three photos. The 3D design, the build under construction and the
            finished building.
          </p>
        </div>
      </section>

      <section className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-14">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((c) => {
              const count =
                c === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => applyFilter(c)}
                  aria-pressed={filter === c}
                  className={`inline-flex items-center gap-2 border px-4 py-2.5 font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    filter === c
                      ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                      : 'border-[var(--line)] bg-white text-[var(--navy)] hover:border-[var(--navy)]'
                  }`}
                >
                  {c}
                  <span
                    className={`text-[10px] ${filter === c ? 'text-white/50' : 'text-[var(--steel)]'}`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-6">
            <ProjectGrid
              key={filter}
              projects={filtered}
              initial={9}
              step={9}
            />
          </div>
        </div>
      </section>

      <ContactCTA
        title="Want a programme like these?"
        intro="Send us your drawings or a description of the site. We will come out, measure properly and quote against a real programme."
      />
    </>
  )
}
