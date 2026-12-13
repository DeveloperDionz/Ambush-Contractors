import { useEffect, useRef, useState } from 'react'
import { TESTIMONIALS } from '../data/content'
import { Stars, Icon } from './Icons'
import { Eyebrow, Picture } from './UI'

export function TestimonialCarousel({ tone = 'light', autoplay = true }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const regionRef = useRef(null)
  const total = TESTIMONIALS.length

  useEffect(() => {
    if (paused || !autoplay) return
    const t = setInterval(() => setIndex((i) => (i + 1) % total), 7000)
    return () => clearInterval(t)
  }, [paused, autoplay, total])

  const go = (dir) =>
    setIndex((i) => (i + dir + total) % total)

  const active = TESTIMONIALS[index]
  const isDark = tone === 'dark'

  return (
    <div
      ref={regionRef}
      role="group"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={
        isDark
          ? 'relative bg-[var(--navy)] text-white'
          : 'relative bg-[var(--paper)] text-[var(--ink)] border border-[var(--line)]'
      }
    >

      <div className="relative grid lg:grid-cols-12">
        {/* photo rail */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10 border-[var(--line)]">
          <div className="flex lg:flex-col">
            {TESTIMONIALS.map((t, i) => {
              const activeItem = i === index
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show review from ${t.name}`}
                  aria-current={activeItem}
                  className={`group relative flex min-w-0 flex-1 lg:flex-none items-center justify-center gap-3 px-2.5 py-4 sm:px-5 sm:py-5 lg:justify-start text-left transition-colors ${
                    isDark
                      ? activeItem
                        ? 'bg-white/[0.06]'
                        : 'hover:bg-white/[0.03]'
                      : activeItem
                        ? 'bg-white'
                        : 'hover:bg-white/60'
                  }`}
                >
                  <Picture
                    src={t.photo}
                    alt={`${t.name}, ${t.role}`}
                    width="48"
                    height="48"
                    className={`h-11 w-11 sm:h-12 sm:w-12 shrink-0 object-cover bg-[var(--line)] transition-opacity ${
                      activeItem ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'
                    }`}
                  />
                  <span className="hidden min-w-0 lg:block">
                    <span
                      className={`block font-display text-[12.5px] font-semibold uppercase tracking-[0.08em] truncate ${
                        isDark
                          ? activeItem
                            ? 'text-white'
                            : 'text-white/60'
                          : activeItem
                            ? 'text-[var(--navy)]'
                            : 'text-[var(--steel)]'
                      }`}
                    >
                      {t.name}
                    </span>
                    <span
                      className={`mt-0.5 block text-[11.5px] truncate ${
                        isDark ? 'text-white/40' : 'text-[var(--steel)]'
                      }`}
                    >
                      {t.role}
                    </span>
                  </span>
                  <span
                    className={`absolute left-0 top-0 h-full w-0.5 ${
                      activeItem ? 'bg-[var(--amber)]' : 'bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* quote panel */}
        <div className="lg:col-span-8 px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <div
            key={active.id}
            aria-live="polite"
            aria-atomic="true"
            className="transition-opacity duration-200"
          >
            <div className="flex items-center justify-between gap-4">
              <Stars rating={active.rating} className="w-4 h-4" />
              <Eyebrow tone={isDark ? 'light' : 'dark'}>{active.project}</Eyebrow>
            </div>
            <blockquote
              className={`mt-6 font-display text-[20px] leading-[1.4] tracking-[-0.01em] sm:text-[26px] lg:text-[30px] ${
                isDark ? 'text-white' : 'text-[var(--navy)]'
              }`}
            >
              <span className="text-[var(--amber)]" aria-hidden="true">
                “
              </span>
              {active.quote}
              <span className="text-[var(--amber)]" aria-hidden="true">
                ”
              </span>
            </blockquote>
            <figcaption
              className={`mt-6 font-display text-[12px] uppercase tracking-[0.16em] ${
                isDark ? 'text-white/50' : 'text-[var(--steel)]'
              }`}
            >
              {active.name} — {active.role}
            </figcaption>
          </div>

          <div
            className={`mt-8 flex items-center justify-between border-t pt-5 ${
              isDark ? 'border-white/12' : 'border-[var(--line)]'
            }`}
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {TESTIMONIALS.map((t, i) => (
                <span
                  key={t.id}
                  className={`h-[3px] transition-all duration-200 ${
                    i === index
                      ? 'w-7 bg-[var(--amber)]'
                      : isDark
                        ? 'w-3 bg-white/25'
                        : 'w-3 bg-[var(--line)]'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous review"
                className={`grid h-10 w-10 place-items-center border transition-colors ${
                  isDark
                    ? 'border-white/20 text-white hover:border-[var(--amber)] hover:text-[var(--amber)]'
                    : 'border-[var(--line)] text-[var(--navy)] hover:border-[var(--navy)]'
                }`}
              >
                <Icon name="arrowLeft" className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next review"
                className={`grid h-10 w-10 place-items-center border transition-colors ${
                  isDark
                    ? 'border-white/20 text-white hover:border-[var(--amber)] hover:text-[var(--amber)]'
                    : 'border-[var(--line)] text-[var(--navy)] hover:border-[var(--navy)]'
                }`}
              >
                <Icon name="arrow" className="w-4 h-4" />
              </button>
            </div>
          </div>
          <span className="sr-only" aria-live="polite">
            Review {index + 1} of {total}
          </span>
        </div>
      </div>
    </div>
  )
}
