import { useMemo, useState } from 'react'
import ProjectCard from './ProjectCard'

/* The project grid used on the Home page. Shows a first batch of cards and a
   "Show more projects" button, so the page stays manageable however many
   projects get added to data/content.js. */
export default function ProjectGrid({ projects, initial = 4, step = 4 }) {
  const [shown, setShown] = useState(initial)

  const visible = useMemo(() => projects.slice(0, shown), [projects, shown])
  const remaining = Math.max(projects.length - visible.length, 0)

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      {remaining > 0 && (
        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setShown((n) => n + step)}
            className="inline-flex items-center gap-2.5 border border-[var(--line)] bg-white px-6 py-3.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--navy)] transition-colors hover:border-[var(--navy)] hover:bg-[var(--paper)]"
          >
            Show {Math.min(step, remaining)} more project{Math.min(step, remaining) === 1 ? '' : 's'}
          </button>
          <p className="font-display text-[10.5px] uppercase tracking-[0.16em] text-[var(--steel)]">
            Showing {visible.length} of {projects.length}
          </p>
        </div>
      )}
    </>
  )
}
