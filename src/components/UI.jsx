import { Link } from 'react-router-dom'
import { Icon } from './Icons'

/* ---------------------------------------------------------------- Buttons */
const btnBase =
  'group inline-flex items-center justify-center gap-2.5 font-display font-semibold tracking-[0.02em] uppercase text-[13px] sm:text-[13.5px] leading-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amber)]'

const variants = {
  primary:
    'bg-[var(--amber)] text-[var(--navy)] border border-[var(--amber)] hover:bg-[var(--amber-dark)] hover:text-white hover:border-[var(--amber-dark)] px-6 sm:px-7 py-4',
  dark: 'bg-[var(--navy)] text-white border border-[var(--navy)] hover:bg-[var(--navy-800)] px-6 sm:px-7 py-4',
  outline:
    'bg-white text-[var(--navy)] border border-[var(--line)] hover:border-[var(--navy)] hover:bg-[var(--paper)] px-6 sm:px-7 py-4',
  ghostLight:
    'bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-white/60 px-6 sm:px-7 py-4',
}

export function Button({
  to,
  href,
  children,
  variant = 'primary',
  className = '',
  withArrow = true,
  ...rest
}) {
  const cls = `${btnBase} ${variants[variant]} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <Icon
          name="arrow"
          className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    )
  }
  return (
    <a href={href} className={cls} {...rest}>
      {content}
    </a>
  )
}

/* ------------------------------------------------------------ Eyebrow/kicker */
export function Eyebrow({ children, tone = 'dark', className = '' }) {
  const color = tone === 'light' ? 'text-white/60' : 'text-[var(--steel)]'
  return (
    <p
      className={`font-display uppercase tracking-[0.22em] text-[11px] font-semibold ${color} ${className}`}
    >
      <span className="inline-block w-6 h-px bg-[var(--amber)] align-middle mr-3" />
      {children}
    </p>
  )
}

/* --------------------------------------------------------- Section heading */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  size = 'md',
  className = '',
  children,
}) {
  const titleColor = tone === 'light' ? 'text-white' : 'text-[var(--navy)]'
  const introColor = tone === 'light' ? 'text-white/65' : 'text-[var(--steel)]'
  const sizes = {
    lg: 'text-[clamp(26px,7.6vw,34px)] leading-[1.06] sm:text-[46px] lg:text-[56px]',
    md: 'text-[clamp(24px,7vw,30px)] leading-[1.08] sm:text-[38px] lg:text-[44px]',
    sm: 'text-[24px] leading-[1.14] sm:text-[28px]',
  }
  const alignCls = align === 'center' ? 'items-center text-center mx-auto' : 'items-start'

  return (
    <div
      className={`flex flex-col ${alignCls} ${align === 'center' ? 'max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-4 font-display font-bold uppercase tracking-[-0.015em] text-balance ${titleColor} ${sizes[size]}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.65] ${introColor}`}>
          {intro}
        </p>
      )}
      {children}
    </div>
  )
}

/* ------------------------------------------------------- Blueprint divider */
export function BlueprintDivider({ tone = 'light', label }) {
  const line = tone === 'light' ? 'bg-[var(--navy)]/15' : 'bg-white/20'
  const text = tone === 'light' ? 'text-[var(--steel)]' : 'text-white/45'
  return (
    <div className="flex items-center gap-4" aria-hidden="true">
      <span className={`h-px flex-1 ${line}`} />
      <span className={`font-display uppercase tracking-[0.3em] text-[10px] ${text}`}>
        {label || '+ + +'}
      </span>
      <span className={`h-px flex-1 ${line}`} />
    </div>
  )
}

/* ------------------------------------------------------------- Breadcrumb-y page hero */
export function PageHero({ eyebrow, title, intro, children, crumb }) {
  return (
    <section className="relative overflow-hidden bg-[var(--navy)] text-white">
      <div
        className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--navy)] to-transparent"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 pt-14 pb-14 sm:pt-20 sm:pb-20">
        {crumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 font-display text-[10.5px] uppercase tracking-[0.24em] text-white/40"
          >
            <Link to="/" className="hover:text-white/80">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--amber)]">{crumb}</span>
          </nav>
        )}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
            <h1 className="mt-5 font-display font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[clamp(28px,8.6vw,38px)] sm:text-[56px] lg:text-[68px] text-balance">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            {intro && (
              <p className="text-[15.5px] leading-[1.65] text-white/60 lg:border-l lg:border-white/15 lg:pl-6">
                {intro}
              </p>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------- Picture helper */
/* Which .webp files actually ship with the site. Vite provides the file list
   at build time, so a missing .webp is simply skipped instead of being
   requested and 404ing. */
const WEBP_SOURCES = new Set(
  Object.keys(import.meta.glob('/public/images/*.webp', { eager: false })).map((p) =>
    p.replace('/public', ''),
  ),
)

export function Picture({ src, alt, className = '', width, height, loading = 'lazy', fetchPriority }) {
  // Serve one file. Modern browsers get WebP when that file exists, everyone
  // else gets the JPG — but only one copy of each photo is kept in the project,
  // so prefer dropping .webp versions of anything you add by hand and letting
  // this fall back to the JPG.
  const [base, query] = String(src).split('?')
  const suffix = query ? `?${query}` : ''
  const webp = base.replace(/\.(jpe?g|png)$/i, '.webp')
  const hasWebp = WEBP_SOURCES.has(webp)

  return (
    <picture>
      {hasWebp && <source srcSet={webp + suffix} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
      />
    </picture>
  )
}

/* ------------------------------------------------------------ Stat strip */
export function StatStrip({ items, tone = 'dark' }) {
  const border = tone === 'light' ? 'border-white/15' : 'border-[var(--line)]'
  const num = tone === 'light' ? 'text-white' : 'text-[var(--navy)]'
  const label = tone === 'light' ? 'text-white/50' : 'text-[var(--steel)]'
  return (
    <dl
      className={`grid grid-cols-2 md:grid-cols-4 border-t ${border} divide-x ${tone === 'light' ? 'divide-white/15' : 'divide-[var(--line)]'}`}
    >
      {items.map(([value, label2]) => (
        <div key={label2} className={`px-4 sm:px-6 py-6 border-b ${border}`}>
          <dt className={`font-display text-[11px] uppercase tracking-[0.18em] ${label}`}>
            {label2}
          </dt>
          <dd
            className={`mt-2 font-display font-bold text-[26px] sm:text-[30px] leading-none ${num}`}
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
