import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { COMPANY, NAV_LINKS } from '../data/site'
import { HERO_SLIDES, HERO_PRIMARY_CTA, HERO_SECONDARY_CTA } from '../data/hero'
import { Icon } from './Icons'
import { asset } from '../lib/asset'

const NUM_SLICES = 14
const SWEEP_MS = 1150
const AUTOPLAY_MS = 6500
const TYPE_MS = 14

const clamp01 = (n) => Math.max(0, Math.min(1, n))
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

/* --------------------------------------------------------- top link bar */
function TopBar() {
  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1b29]/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="flex h-14 items-center justify-between gap-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label={`${COMPANY.name} — home`}
          >
            <img
              src={asset('/images/logo-mark.png')}
              alt=""
              className="h-7 w-auto shrink-0 sm:h-8"
              width="400"
              height="235"
              aria-hidden="true"
            />
            <span className="font-display text-[14px] font-extrabold uppercase tracking-[0.12em] sm:text-[15px]">
              Ambush
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="whitespace-nowrap px-1.5 py-2 font-display text-[10px] uppercase tracking-[0.05em] text-white/70 transition-colors hover:text-[var(--amber)] xl:px-2.5 xl:text-[11px] xl:tracking-[0.12em]"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={`tel:${COMPANY.phoneHref}`}
              className="hidden items-center gap-2 whitespace-nowrap border border-white/20 px-3 py-2 font-display text-[11px] uppercase tracking-[0.1em] text-white/85 transition-colors hover:border-white/50 xl:inline-flex"
            >
              <Icon name="phone" className="h-3.5 w-3.5 text-[var(--amber)]" />
              {COMPANY.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[var(--amber)] px-2.5 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--navy)] transition-colors hover:bg-[var(--amber-dark)] hover:text-white sm:gap-2 sm:px-4 sm:text-[11px]"
            >
              <span className="hidden sm:inline">Request a quote</span>
              <span className="sm:hidden">Quote</span>
              <Icon name="arrow" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* every page link, always visible on small screens */}
        <nav
          aria-label="Main navigation (compact)"
          className="flex flex-wrap items-center gap-1.5 pb-2.5 lg:hidden"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="whitespace-nowrap rounded-[3px] border border-white/15 px-2.5 py-1.5 font-display text-[10px] uppercase tracking-[0.12em] text-white/75 transition-colors hover:border-[var(--amber)] hover:text-[var(--amber)]"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------ CTA button */
function HeroButton({ label, to, variant = 'primary' }) {
  const [hovered, setHovered] = useState(false)
  const isPrimary = variant === 'primary'
  const chars = useMemo(() => Array.from(label), [label])

  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`group inline-flex h-[56px] items-center justify-center gap-4 rounded-[6px] border px-7 font-display text-[15px] font-semibold uppercase tracking-[0.06em] transition-colors duration-200 sm:h-[58px] sm:min-w-[220px] sm:px-8 sm:text-[16px] ${
        isPrimary
          ? 'border-[var(--amber)] bg-[var(--amber)] text-[var(--navy)] hover:border-[var(--amber-dark)] hover:bg-[var(--amber-dark)] hover:text-white'
          : 'border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/10'
      }`}
    >
      <span className="inline-flex overflow-hidden whitespace-nowrap select-none">
        {chars.map((c, i) => (
          <span
            key={`${c}-${i}`}
            className="inline-block transition-opacity duration-200"
            style={{
              opacity: hovered ? 1 : 0.999,
              transitionDelay: hovered ? `${i * 18}ms` : '0ms',
              animation: hovered ? `hero-char-in 180ms ${i * 18}ms both` : 'none',
            }}
          >
            {c === ' ' ? '\u00A0' : c}
          </span>
        ))}
      </span>
      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden">
        <span
          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
            hovered ? 'translate-x-[140%] opacity-0' : 'translate-x-0 opacity-100'
          }`}
        >
          <Icon name="arrow" className="h-5 w-5" />
        </span>
        <span
          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
            hovered ? 'translate-x-0 opacity-100' : '-translate-x-[140%] opacity-0'
          }`}
        >
          <Icon name="arrow" className="h-5 w-5" />
        </span>
      </span>
    </Link>
  )
}

/* ------------------------------------------------------------ main header */
export function HeaderHero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [targetSlide, setTargetSlide] = useState(1)
  const [sweep, setSweep] = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const [hoverPos, setHoverPos] = useState(0.5)
  const [hoverIntensity, setHoverIntensity] = useState(0)
  const [typed, setTyped] = useState(0)

  const heroRef = useRef(null)
  const rafRef = useRef(null)
  const fadeRef = useRef(null)
  const transitioningRef = useRef(false)

  const slide = HERO_SLIDES[currentSlide]
  const fullText = useMemo(
    () => slide.segments.map((s) => s.text).join(''),
    [slide],
  )

  /* preload every hero image once */
  useEffect(() => {
    HERO_SLIDES.forEach((s) => {
      const img = new Image()
      img.src = s.bgImage
    })
  }, [])

  /* ---------------------------------------------------------- transitions */
  const triggerTransition = useCallback((nextIndex) => {
    if (transitioningRef.current) return
    setCurrentSlide((current) => {
      const next =
        nextIndex !== undefined ? nextIndex : (current + 1) % HERO_SLIDES.length
      if (next === current) return current

      transitioningRef.current = true
      setTargetSlide(next)
      setTransitioning(true)

      const start = performance.now()
      const step = (now) => {
        const t = clamp01((now - start) / SWEEP_MS)
        setSweep(easeOutCubic(t))
        if (t < 1) {
          rafRef.current = requestAnimationFrame(step)
        } else {
          transitioningRef.current = false
          setCurrentSlide(next)
          setSweep(0)
          setTransitioning(false)
          setTargetSlide((next + 1) % HERO_SLIDES.length)
        }
      }
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(step)
      return current
    })
  }, [])

  /* autoplay */
  useEffect(() => {
    if (transitioning) return
    const t = window.setTimeout(() => triggerTransition(), AUTOPLAY_MS)
    return () => window.clearTimeout(t)
  }, [currentSlide, transitioning, triggerTransition])

  /* cleanup rafs */
  useEffect(
    () => () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      if (fadeRef.current) cancelAnimationFrame(fadeRef.current)
    },
    [],
  )

  /* --------------------------------------------------------- typing effect */
  useEffect(() => {
    setTyped(0)
    const total = fullText.length
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(total)
      return
    }
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setTyped(i)
      if (i >= total) window.clearInterval(id)
    }, TYPE_MS)
    return () => window.clearInterval(id)
  }, [fullText])

  /* ---------------------------------------------------- cursor slat reveal */
  const setHoverFromEvent = (clientX) => {
    const el = heroRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = clamp01((clientX - rect.left) / rect.width)
    setHoverPos(x)
    if (!transitioningRef.current) {
      setHoverIntensity(0.92)
      setTargetSlide((currentSlide + 1) % HERO_SLIDES.length)
    }
  }

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return
    setHoverFromEvent(e.clientX)
  }

  const onPointerLeave = () => {
    if (transitioningRef.current) return
    const start = performance.now()
    const from = hoverIntensity
    const run = (now) => {
      const t = clamp01((now - start) / 320)
      setHoverIntensity(from * (1 - t))
      if (t < 1) fadeRef.current = requestAnimationFrame(run)
      else setHoverIntensity(0)
    }
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current)
    fadeRef.current = requestAnimationFrame(run)
  }

  const goToSlide = (idx) => {
    if (idx === currentSlide) return
    triggerTransition(idx)
  }

  /* ----------------------------------------------------- headline renderer */
  const headline = useMemo(() => {
    let cursor = 0
    return slide.segments.map((seg, i) => {
      const startIdx = cursor
      cursor += seg.text.length
      if (typed <= startIdx) return null
      const visible = seg.text.slice(0, Math.max(0, typed - startIdx))
      if (!visible) return null
      return (
        <span
          key={i}
          style={{ color: seg.muted ? 'rgba(255,255,255,0.5)' : '#FEFEFE' }}
        >
          {visible}
        </span>
      )
    })
  }, [slide, typed])

  const typingDone = typed >= fullText.length

  return (
    <header className="relative w-full bg-[#0b1b29] text-white">
      <style>{`
        @keyframes hero-char-in {
          from { opacity: 0; transform: translateY(2px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-caret { animation: hero-caret-blink 1.1s steps(1) infinite; }
        @keyframes hero-caret-blink { 0%,60% { opacity: 1 } 61%,100% { opacity: .15 } }
        @media (prefers-reduced-motion: reduce) {
          .hero-caret { animation: none }
        }
      `}</style>

      <TopBar />

      {/* ------------------------------------------------------------ the hero */}
      <div
        ref={heroRef}
        onPointerMove={onPointerMove}
        onPointerDown={(e) =>
          e.pointerType !== 'mouse' && setHoverFromEvent(e.clientX)
        }
        onPointerLeave={onPointerLeave}
        className="relative flex min-h-[560px] w-full flex-col justify-between overflow-hidden sm:min-h-[660px] lg:min-h-[calc(100svh-104px)]"
      >
        {/* slat background */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 flex">
            {Array.from({ length: NUM_SLICES }).map((_, k) => {
              let newPct = 0
              let hidePct = 0
              let slatActive = false

              if (transitioning) {
                const start = (k / NUM_SLICES) * 0.5
                const pk = clamp01((sweep - start) / 0.5)
                newPct = pk * 100
                hidePct = pk * 100
                slatActive = pk > 0.01 && pk < 0.99
              } else if (hoverIntensity > 0.001) {
                const center = hoverPos * NUM_SLICES
                const d = Math.abs(k + 0.5 - center)
                if (d < 2.5) {
                  const falloff = Math.cos((d / 2.5) * (Math.PI / 2))
                  const slit = Math.pow(falloff, 1.15) * (0.115 * hoverIntensity)
                  hidePct = slit * 100
                  newPct = slit * 100
                  slatActive = slit > 0.002
                }
              }

              return (
                <div
                  key={k}
                  className={`relative h-full flex-1 overflow-hidden bg-[#0b1b29] ${
                    slatActive ? 'border-r border-[#0b1b29]/90' : ''
                  }`}
                >
                  {hidePct < 99.9 && (
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        clipPath:
                          hidePct > 0.1 ? `inset(0 0 0 ${hidePct}%)` : 'none',
                      }}
                    >
                      <img
                        src={HERO_SLIDES[currentSlide].bgImage}
                        alt=""
                        className="absolute top-0 h-full max-w-none object-cover"
                        style={{
                          width: `${NUM_SLICES * 100}%`,
                          left: `-${k * 100}%`,
                        }}
                        draggable="false"
                      />
                    </div>
                  )}
                  {newPct > 0.1 && (
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        clipPath: `inset(0 ${Math.max(0, 100 - newPct)}% 0 0)`,
                      }}
                    >
                      <img
                        src={HERO_SLIDES[targetSlide].bgImage}
                        alt=""
                        className="absolute top-0 h-full max-w-none object-cover"
                        style={{
                          width: `${NUM_SLICES * 100}%`,
                          left: `-${k * 100}%`,
                        }}
                        draggable="false"
                      />
                    </div>
                  )}
                  {slatActive && (
                    <div
                      className={`absolute bottom-0 top-0 z-[1] w-[1.5px] bg-[#07131d] ${
                        transitioning ? '' : 'opacity-80'
                      }`}
                      style={{
                        left: transitioning ? `${newPct}%` : `${hidePct}%`,
                      }}
                    />
                  )}
                </div>
              )
            })}
          </div>

          <div className="absolute inset-0 bg-[#07131d]/35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07131d]/55 via-[#07131d]/10 to-[#07131d]/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07131d]/60 via-[#07131d]/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[64%] bg-gradient-to-t from-[#07131d]/95 via-[#07131d]/45 to-transparent" />
        </div>

        {/* content */}
        <div className="relative z-10 flex w-full flex-1 flex-col">
          <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-5 pb-10 pt-7 sm:px-8 sm:pt-10">
            {/* wordmark */}
            <div className="flex items-start justify-between gap-4">
              <Link
                to="/"
                className="block shrink-0 select-none"
                aria-label={`${COMPANY.name} — home`}
              >
                <img
                  src={asset('/images/logo-mark.png')}
                  alt=""
                  className="h-[38px] w-auto sm:h-[56px]"
                  width="400"
                  height="235"
                  aria-hidden="true"
                  fetchPriority="high"
                />
                <span className="mt-2.5 block font-display text-[clamp(34px,9vw,64px)] font-extrabold uppercase leading-[0.84] tracking-[-0.02em] sm:mt-3 sm:text-[72px]">
                  AMBUSH
                </span>
                <span className="mt-2 block font-display text-[9px] uppercase tracking-[0.28em] text-white/45 sm:text-[10px]">
                  Contractors and Builders Ltd
                </span>
              </Link>

              <a
                href={`tel:${COMPANY.phoneHref}`}
                className="hidden items-center gap-2 whitespace-nowrap border border-white/25 px-3.5 py-2.5 font-display text-[11px] uppercase tracking-[0.1em] text-white/85 transition-colors hover:border-[var(--amber)] hover:text-[var(--amber)] sm:inline-flex"
              >
                <Icon name="phone" className="h-4 w-4 text-[var(--amber)]" />
                {COMPANY.phoneDisplay}
              </a>
            </div>

            <div className="min-h-[24px] flex-1 sm:min-h-[40px]" />

            {/* bottom block */}
            <div className="flex flex-col gap-8 pb-2 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              {/* left visual card */}
              <div className="relative hidden h-[200px] w-full max-w-[300px] shrink-0 overflow-hidden rounded-[10px] border border-white/10 bg-[#0b1b29] lg:block">
                <img
                  src={asset('/images/hero-loop.jpg')}
                  alt="Ambush site manager with a clipboard on a concrete frame at dusk"
                  className="h-full w-full object-cover"
                  width="768"
                  height="1376"
                  loading="eager"
                  decoding="async"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#07131d] to-transparent px-3 pb-2.5 pt-6">
                  <span className="font-display text-[9px] uppercase tracking-[0.2em] text-white/70">
                    On site · Kenya
                  </span>
                  <span className="flex items-center gap-1.5 font-display text-[9px] uppercase tracking-[0.16em] text-[var(--amber)]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--amber)]" />
                    Live
                  </span>
                </div>
              </div>

              {/* right: headline + CTAs */}
              <div className="w-full max-w-[760px]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[var(--amber)] sm:text-[11.5px]">
                    {slide.kicker}
                  </span>
                  <span
                    className="ml-auto flex items-center gap-1.5"
                    role="tablist"
                    aria-label="Hero slides"
                  >
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === currentSlide}
                        aria-label={`Slide ${idx + 1}: ${s.kickerShort}`}
                        onClick={() => goToSlide(idx)}
                        className={`h-[3px] rounded-full transition-all duration-300 ${
                          idx === currentSlide
                            ? 'w-6 bg-[var(--amber)]'
                            : 'w-2.5 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </span>
                </div>

                <h1 className="mt-3 min-h-[112px] font-display text-[clamp(19px,5.4vw,22px)] font-semibold uppercase leading-[1.42] tracking-[0.005em] sm:min-h-[128px] sm:text-[26px] sm:leading-[1.4] md:text-[30px] lg:min-h-[150px] lg:text-[32px]">
                  {headline}
                  <span
                    aria-hidden="true"
                    className={`ml-1.5 inline-block h-[0.78em] w-[3px] translate-y-[0.06em] bg-[var(--amber)] ${
                      typingDone ? 'opacity-40' : 'hero-caret'
                    }`}
                  />
                  <span className="sr-only">{fullText}</span>
                </h1>

                <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
                  <HeroButton {...HERO_PRIMARY_CTA} variant="primary" />
                  <HeroButton {...HERO_SECONDARY_CTA} variant="secondary" />
                </div>

                <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-display text-[10px] uppercase tracking-[0.16em] text-white/40">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="pin" className="h-3.5 w-3.5 text-[var(--amber)]" />
                    {COMPANY.address}
                  </span>
                  <span className="hidden h-3 w-px bg-white/20 sm:block" />
                  <span>NCA-1 registered</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* hazard bottom edge, keeps the industrial theme */}
    </header>
  )
}
