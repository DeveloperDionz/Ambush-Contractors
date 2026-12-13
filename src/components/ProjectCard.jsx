import { useState } from 'react'
import { Picture } from '../components/UI'
import { Icon } from '../components/Icons'
import { STAGES } from '../components/StageGallery'

/* One card per project. The card shows one photo at a time — start on the 3D
   design, tap through to the build and the finished building — and everything
   else about the project stays inside the same card. */
export default function ProjectCard({ project }) {
  const [active, setActive] = useState(0)
  const stage = STAGES[active]

  const specs = [
    [project.specs?.type || project.contract || '—'],
    [project.specs?.plot || '—'],
    [project.specs?.built || '—'],
  ]

  return (
    <article className="group flex flex-col overflow-hidden bg-[var(--navy)]">
      {/* photo area — three stages, one card */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0a1725]">
        {STAGES.map((s) => (
          <Picture
            key={s.key}
            src={project[s.key]}
            alt={project[`${s.key}Alt`] || `${project.title} — ${s.label}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              s.key === stage.key ? 'opacity-100' : 'opacity-0'
            }`}
            width="1200"
            height="900"
            loading={s.key === 'design' ? 'lazy' : 'lazy'}
          />
        ))}

        {/* stage label, top left */}
        <span className="absolute left-3 top-3 bg-[var(--amber)] px-2.5 py-1 font-display text-[9px] uppercase tracking-[0.16em] text-[var(--navy)]">
          {stage.label}
        </span>

        {/* stage counter */}
        <span className="absolute right-3 top-3 bg-[var(--ink)]/70 px-2 py-1 font-display text-[9px] uppercase tracking-[0.14em] text-white">
          {active + 1} / 3
        </span>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h2 className="font-display text-[14.5px] font-semibold uppercase leading-tight tracking-[0.03em] text-white sm:text-[15.5px]">
          {project.title}
        </h2>
        {project.price && (
          <p className="mt-2 font-display text-[13.5px] font-semibold text-[var(--amber)]">
            {project.price}
          </p>
        )}

        <div className="mt-auto grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-3 text-center">
          {specs.map(([value], i) => (
            <span
              key={i}
              className="px-1 font-display text-[10.5px] leading-tight text-white/70"
            >
              {value}
            </span>
          ))}
        </div>

        {/* the three stages live inside this card */}
        <div className="mt-3 grid grid-cols-3 gap-px bg-white/10" role="group" aria-label={`Stages for ${project.title}`}>
          {STAGES.map((s, i) => {
            const isActive = i === active
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className={`flex items-center justify-center gap-1 px-1 py-2 font-display text-[9px] uppercase tracking-[0.04em] transition-colors ${
                  isActive
                    ? 'bg-[var(--amber)] text-[var(--navy)]'
                    : 'bg-[#12263a] text-white/60 hover:bg-[#1a3350] hover:text-white'
                }`}
              >
                {isActive && <Icon name="check" className="h-3 w-3" />}
                {s.short}
              </button>
            )
          })}
        </div>
      </div>
    </article>
  )
}
