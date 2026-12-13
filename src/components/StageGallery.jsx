import { useMemo, useState } from 'react'
import { Picture } from './UI'
import { Icon } from './Icons'

export const STAGES = [
  { key: 'design', label: '3D Design', short: 'Design', tone: 'light' },
  { key: 'build', label: 'Under Construction', short: 'Construction', tone: 'mid' },
  { key: 'after', label: 'Completed', short: 'Complete', tone: 'done' },
]

/* ---------------------------------------------------- three-stage gallery */
export function StageGallery({ project, className = '', aspect = 'aspect-[4/3]' }) {
  const [active, setActive] = useState(2)

  const stage = STAGES[active]
  const img = project[stage.key]
  const alt = project[`${stage.key}Alt`]

  return (
    <div className={className}>
      <div className={`relative overflow-hidden bg-[var(--navy)] ${aspect}`}>
        <Picture
          src={img}
          alt={alt}
          className="h-full w-full object-cover"
          width="1200"
          height="900"
        />
        <span
          className={`absolute left-3 top-3 px-2.5 py-1 font-display text-[9.5px] uppercase tracking-[0.18em] text-white ${
            stage.key === 'design'
              ? 'bg-[var(--navy)]/85'
              : stage.key === 'build'
                ? 'bg-[var(--steel)]/95'
                : 'bg-[var(--amber)]'
          }`}
        >
          {stage.label}
        </span>
        <span className="absolute right-3 top-3 bg-white/95 px-2 py-1 font-display text-[9.5px] uppercase tracking-[0.16em] text-[var(--navy)]">
          {active + 1} / 3
        </span>
      </div>

      {/* stage selector */}
      <div
        className="mt-2 grid grid-cols-3 gap-px bg-[var(--line)]"
        role="group"
        aria-label={`Stages for ${project.title}`}
      >
        {STAGES.map((s, i) => {
          const isActive = i === active
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={isActive}
              className={`flex items-center justify-center gap-1 whitespace-nowrap px-1 py-2.5 font-display text-[9px] uppercase tracking-[0.03em] transition-colors sm:gap-1.5 sm:text-[10px] sm:tracking-[0.06em] ${
                isActive
                  ? 'bg-[var(--navy)] text-white'
                  : 'bg-white text-[var(--steel)] hover:text-[var(--navy)]'
              }`}
            >
              <span
                className={`grid h-4 w-4 shrink-0 place-items-center rounded-full text-[8px] ${
                  isActive
                    ? 'bg-[var(--amber)] text-[var(--navy)]'
                    : 'bg-[var(--paper)] text-[var(--navy)]'
                }`}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <span className="hidden sm:inline">{s.short}</span>
              <span className="sm:hidden">{['Plan', 'Build', 'Done'][i]}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* --------------------------------------------- stage strip used in the modal */
export function StageStrip({ project }) {
  const items = useMemo(
    () =>
      STAGES.map((s) => ({
        ...s,
        img: project[s.key],
        alt: project[`${s.key}Alt`],
      })),
    [project],
  )

  return (
    <ol className="grid gap-2 sm:grid-cols-3">
      {items.map((s, i) => (
        <li key={s.key} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden bg-[var(--navy)]">
            <Picture
              src={s.img}
              alt={s.alt}
              className="h-full w-full object-cover"
              width="1200"
              height="900"
            />
            <span
              className={`absolute inset-x-0 top-0 flex items-center gap-1.5 px-2 py-1.5 font-display text-[9px] uppercase tracking-[0.16em] text-white ${
                s.key === 'design'
                  ? 'bg-[var(--navy)]/85'
                  : s.key === 'build'
                    ? 'bg-[var(--steel)]/95'
                    : 'bg-[var(--amber)]'
              }`}
            >
              <span aria-hidden="true">{i + 1}</span>
              {s.label}
            </span>
          </div>
        </li>
      ))}
    </ol>
  )
}

/* -------------------------------------------------------------- lightbox */
export function StageLightbox({ project, startIndex = 0, onClose }) {
  const [idx, setIdx] = useState(startIndex)
  const stage = STAGES[idx]

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--ink)]/90 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — ${stage.label}`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-[var(--navy)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-4 py-3 text-white sm:px-6">
          <div>
            <p className="font-display text-[9.5px] uppercase tracking-[0.2em] text-[var(--amber)]">
              {project.category} · {project.location}
            </p>
            <h2 className="mt-1 font-display text-[15px] font-bold uppercase tracking-[0.02em] sm:text-[18px]">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image"
            className="grid h-9 w-9 shrink-0 place-items-center border border-white/25 text-white hover:border-[var(--amber)] hover:text-[var(--amber)]"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        <div className="relative">
          <Picture
            src={project[stage.key]}
            alt={project[`${stage.key}Alt`]}
            className="max-h-[64vh] w-full object-contain bg-[var(--ink)]"
            width="1200"
            height="900"
            loading="eager"
          />
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Stage">
            {STAGES.map((s, i) => (
              <button
                key={s.key}
                type="button"
                role="tab"
                aria-selected={i === idx}
                onClick={() => setIdx(i)}
                className={`px-2.5 py-1.5 font-display text-[9.5px] uppercase tracking-[0.14em] transition-colors ${
                  i === idx
                    ? 'bg-[var(--amber)] text-[var(--navy)]'
                    : 'border border-white/25 text-white/75 hover:text-white'
                }`}
              >
                {s.short}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIdx((v) => (v + 2) % 3)}
              aria-label="Previous stage"
              className="grid h-9 w-9 place-items-center border border-white/25 text-white hover:border-white/60"
            >
              <Icon name="arrowLeft" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((v) => (v + 1) % 3)}
              aria-label="Next stage"
              className="grid h-9 w-9 place-items-center border border-white/25 text-white hover:border-white/60"
            >
              <Icon name="arrow" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
