import { useCallback, useRef, useState } from 'react'

export function BeforeAfter({ before, after, beforeAlt, afterAlt, title }) {
  const [pos, setPos] = useState(50)
  const [dragging, setDragging] = useState(false)
  const frameRef = useRef(null)

  const update = useCallback((clientX) => {
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.max(0, Math.min(100, pct)))
  }, [])

  return (
    <div className="select-none">
      <div
        ref={frameRef}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--navy)] touch-pan-y"
        onPointerDown={(e) => {
          setDragging(true)
          e.currentTarget.setPointerCapture(e.pointerId)
          update(e.clientX)
        }}
        onPointerMove={(e) => {
          if (dragging) update(e.clientX)
        }}
        onPointerUp={(e) => {
          setDragging(false)
          e.currentTarget.releasePointerCapture?.(e.pointerId)
        }}
        onPointerCancel={() => setDragging(false)}
      >
        <img
          src={after}
          alt={afterAlt}
          className="absolute inset-0 h-full w-full object-cover"
          width="1400"
          height="763"
          loading="lazy"
          decoding="async"
          draggable="false"
        />
        <span className="absolute right-3 top-3 z-10 bg-[var(--amber)] px-2.5 py-1 font-display text-[9.5px] uppercase tracking-[0.2em] text-[var(--navy)]">
          After
        </span>

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          aria-hidden="true"
        >
          <img
            src={before}
            alt={beforeAlt}
            className="absolute inset-0 h-full w-full object-cover"
            width="1400"
            height="763"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
          <span className="absolute left-3 top-3 bg-[var(--navy)]/85 px-2.5 py-1 font-display text-[9.5px] uppercase tracking-[0.2em] text-white">
            Before
          </span>
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white/90"
          style={{ left: `${pos}%` }}
          aria-hidden="true"
        >
          <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[var(--navy)] shadow-lg">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 6 4 12l5 6M15 6l5 6-5 6" />
            </svg>
          </span>
        </div>
      </div>

      <label className="mt-3 flex items-center gap-3">
        <span className="sr-only">
          Reveal before and after images for {title || 'this project'}
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none bg-[var(--line)] accent-[var(--amber)]"
          aria-valuetext={`${Math.round(pos)} percent before image`}
        />
        <span className="w-10 shrink-0 text-right font-display text-[11px] tracking-[0.1em] text-[var(--steel)]">
          {Math.round(pos)}%
        </span>
      </label>
    </div>
  )
}
