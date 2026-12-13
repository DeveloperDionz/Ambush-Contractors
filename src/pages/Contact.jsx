import { useRef, useState } from 'react'
import { PageHero, SectionHeading, BlueprintDivider } from '../components/UI'
import { Icon } from '../components/Icons'
import { COMPANY, PROJECT_TYPES, BUDGETS, whatsappLink } from '../data/site'
import { asset } from '../lib/asset'

const initialForm = {
  name: '',
  phone: '',
  email: '',
  projectType: '',
  location: '',
  budget: '',
  timeline: '',
  message: '',
  consent: false,
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your full name.'
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone number we can reach you on.'
  } else if (!/^[+()\d][\d\s\-()]{6,}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number, e.g. +254 723 605 337.'
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'That email address does not look right.'
  }
  if (!values.projectType) errors.projectType = 'Select the type of project.'
  if (!values.location.trim()) errors.location = 'Where is the site located?'
  if (!values.budget) errors.budget = 'Select an estimated budget range.'
  if (!values.message.trim() || values.message.trim().length < 12) {
    errors.message = 'Add a short description of the work (at least 12 characters).'
  }
  if (!values.consent) errors.consent = 'Please agree to be contacted about your enquiry.'
  return errors
}

const fieldCls =
  'w-full border border-[var(--line)] bg-white px-3.5 py-3 text-[14.5px] text-[var(--ink)] placeholder:text-[var(--steel)]/70 focus:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--amber)]/25'
const labelCls =
  'block font-display text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[var(--navy)]'

export default function Contact() {
  const [values, setValues] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const formRef = useRef(null)

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setValues((v) => ({ ...v, [key]: value }))
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0]
      const el = formRef.current?.querySelector(`[name="${first}"]`)
      el?.focus()
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setStatus('sending')

    // Static site: build a mailto handoff so the enquiry is not lost.
    const body = [
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email || '—'}`,
      `Project type: ${values.projectType}`,
      `Location: ${values.location}`,
      `Budget: ${values.budget}`,
      `Target start: ${values.timeline || '—'}`,
      '',
      'Scope:',
      values.message,
    ].join('\n')

    const subject = `Quote request — ${values.projectType} in ${values.location}`
    const mailto = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`

    window.setTimeout(() => {
      setStatus('sent')
      window.location.href = mailto
    }, 650)
  }

  const reset = () => {
    setValues(initialForm)
    setErrors({})
    setStatus('idle')
  }

  const whatsappHref = whatsappLink(
    [
      'Hello Ambush Contractors, I would like a quote.',
      '',
      `Name: ${values.name || '—'}`,
      `Project type: ${values.projectType || '—'}`,
      `Location: ${values.location || '—'}`,
      `Budget: ${values.budget || '—'}`,
      '',
      values.message || '',
    ].join('\n'),
  )

  const openWhatsApp = () => {
    window.open(whatsappHref, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Kiambu Road · Before Kiambu Polytechnic"
        title="Request a quote"
        intro="Tell us what you want to build, where it is and what you have set aside for it. Site visits are usually within 48 hours."
      >
        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={`tel:${COMPANY.phoneHref}`}
            className="inline-flex items-center gap-2 bg-[var(--amber)] px-5 py-3.5 font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[var(--navy)] hover:bg-[var(--amber-dark)]"
          >
            <Icon name="phone" className="h-4 w-4" />
            {COMPANY.phoneDisplay}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with Ambush Contractors on WhatsApp at ${COMPANY.phoneDisplay}`}
            className="inline-flex items-center gap-2 border border-white/25 px-5 py-3.5 font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white hover:border-white/60"
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </PageHero>

      {/* FORM */}
      <section className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Quote request form"
                title="Project details"
                intro="Fields marked with an asterisk are required. We reply to every enquiry within one working day."
                size="sm"
              />

              {status === 'sent' ? (
                <div
                  className="mt-8 border border-[var(--navy)] bg-white p-6 sm:p-8"
                  role="status"
                  aria-live="polite"
                >
                  <span className="grid h-12 w-12 place-items-center bg-[var(--amber)] text-[var(--navy)]">
                    <Icon name="check" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-[18px] font-bold uppercase tracking-[0.02em] text-[var(--navy)]">
                    Request prepared — nearly done
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[var(--ink)]">
                    Your email app should now be open with the details filled in — press
                    send and it is with us. If it did not open, use one of the buttons
                    below and we will pick it up from there.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={openWhatsApp}
                      className="inline-flex items-center gap-2 bg-[var(--navy)] px-5 py-3 font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[var(--navy-800)]"
                    >
                      <Icon name="whatsapp" className="h-4 w-4" />
                      Send on WhatsApp instead
                    </button>
                    <a
                      href={`tel:${COMPANY.phoneHref}`}
                      className="inline-flex items-center gap-2 border border-[var(--line)] bg-white px-5 py-3 font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[var(--navy)] hover:border-[var(--navy)]"
                    >
                      <Icon name="phone" className="h-4 w-4" />
                      Call us now
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-2 px-3 py-3 font-display text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[var(--steel)] underline underline-offset-4 hover:text-[var(--navy)]"
                    >
                      Start another request
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={onSubmit}
                  noValidate
                  className="mt-8 border border-[var(--line)] bg-white p-5 sm:p-7"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                      <label htmlFor="name" className={labelCls}>
                        Full name <span className="text-[var(--amber)]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={set('name')}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        placeholder="e.g. Grace Wanjiru"
                        className={`mt-2 ${fieldCls}`}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1.5 text-[12.5px] text-[#b3261e]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelCls}>
                        Phone / WhatsApp <span className="text-[var(--amber)]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={set('phone')}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        placeholder="+254 7xx xxx xxx"
                        className={`mt-2 ${fieldCls}`}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-[12.5px] text-[#b3261e]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className={labelCls}>
                        Email <span className="font-normal normal-case tracking-normal text-[var(--steel)]">(optional)</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={set('email')}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        placeholder="you@example.com"
                        className={`mt-2 ${fieldCls}`}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-[12.5px] text-[#b3261e]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="projectType" className={labelCls}>
                        Project type <span className="text-[var(--amber)]">*</span>
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={values.projectType}
                        onChange={set('projectType')}
                        aria-invalid={!!errors.projectType}
                        aria-describedby={errors.projectType ? 'projectType-error' : undefined}
                        className={`mt-2 ${fieldCls} ${values.projectType ? '' : 'text-[var(--steel)]'}`}
                      >
                        <option value="">Select a type…</option>
                        {PROJECT_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p id="projectType-error" className="mt-1.5 text-[12.5px] text-[#b3261e]">
                          {errors.projectType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="location" className={labelCls}>
                        Site location <span className="text-[var(--amber)]">*</span>
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        value={values.location}
                        onChange={set('location')}
                        aria-invalid={!!errors.location}
                        aria-describedby={errors.location ? 'location-error' : undefined}
                        placeholder="County / town / estate"
                        className={`mt-2 ${fieldCls}`}
                      />
                      {errors.location && (
                        <p id="location-error" className="mt-1.5 text-[12.5px] text-[#b3261e]">
                          {errors.location}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="budget" className={labelCls}>
                        Estimated budget (KSh) <span className="text-[var(--amber)]">*</span>
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={values.budget}
                        onChange={set('budget')}
                        aria-invalid={!!errors.budget}
                        aria-describedby={errors.budget ? 'budget-error' : undefined}
                        className={`mt-2 ${fieldCls} ${values.budget ? '' : 'text-[var(--steel)]'}`}
                      >
                        <option value="">Select a range…</option>
                        {BUDGETS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p id="budget-error" className="mt-1.5 text-[12.5px] text-[#b3261e]">
                          {errors.budget}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="timeline" className={labelCls}>
                        Target start{' '}
                        <span className="font-normal normal-case tracking-normal text-[var(--steel)]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="timeline"
                        name="timeline"
                        type="text"
                        value={values.timeline}
                        onChange={set('timeline')}
                        placeholder="e.g. March 2027, or as soon as possible"
                        className={`mt-2 ${fieldCls}`}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className={labelCls}>
                        Describe the work <span className="text-[var(--amber)]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={values.message}
                        onChange={set('message')}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                        placeholder="e.g. Three-bedroom bungalow on a 50x100 plot, drawings ready, need groundworks through to finishes."
                        className={`mt-2 ${fieldCls} resize-y`}
                      />
                      {errors.message ? (
                        <p id="message-error" className="mt-1.5 text-[12.5px] text-[#b3261e]">
                          {errors.message}
                        </p>
                      ) : (
                        <p id="message-hint" className="mt-1.5 text-[12.5px] text-[var(--steel)]">
                          Include plot size, number of floors, whether you have drawings, and
                          anything already built.
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="consent"
                        className="flex items-start gap-3 text-[13.5px] leading-[1.6] text-[var(--ink)]"
                      >
                        <input
                          id="consent"
                          name="consent"
                          type="checkbox"
                          checked={values.consent}
                          onChange={set('consent')}
                          aria-invalid={!!errors.consent}
                          aria-describedby={errors.consent ? 'consent-error' : undefined}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--amber)]"
                        />
                        <span>
                          I agree to be contacted by Ambush Contractors and Builders Ltd about this
                          enquiry. <span className="text-[var(--amber)]">*</span>
                        </span>
                      </label>
                      {errors.consent && (
                        <p id="consent-error" className="mt-1.5 text-[12.5px] text-[#b3261e]">
                          {errors.consent}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="inline-flex items-center justify-center gap-2.5 bg-[var(--amber)] px-6 py-4 font-display text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[var(--navy)] transition-colors hover:bg-[var(--amber-dark)] disabled:opacity-70"
                    >
                      {status === 'sending' ? 'Sending…' : 'Send quote request'}
                      <Icon name="arrow" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={openWhatsApp}
                      className="inline-flex items-center justify-center gap-2 border border-[var(--line)] px-6 py-4 font-display text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[var(--navy)] hover:border-[var(--navy)]"
                    >
                      <Icon name="whatsapp" className="h-4 w-4" />
                      Send on WhatsApp
                    </button>
                  </div>
                  <p className="mt-4 text-[12px] leading-[1.6] text-[var(--steel)]">
                    This static form prepares an email in your mail app — no data is stored
                    on this website. Prefer to talk? Call {COMPANY.phoneDisplay}.
                  </p>
                </form>
              )}
            </div>

            {/* OFFICE DETAILS */}
            <aside className="lg:col-span-5">
              <div className="border border-[var(--line)] bg-[var(--navy)] text-white">
                <div className="border-b border-white/15 px-5 py-4">
                  <p className="font-display text-[10px] uppercase tracking-[0.24em] text-white/45">
                    Office & yard
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <img
                      src={asset('/images/logo-mark.png')}
                      alt=""
                      className="h-9 w-auto shrink-0"
                      width="400"
                      height="235"
                      aria-hidden="true"
                    />
                    <p className="font-display text-[13px] font-bold uppercase leading-[1.25] tracking-[0.04em]">
                      Ambush Contractors<br />and Builders Ltd
                    </p>
                  </div>
                </div>
                <ul className="divide-y divide-white/10">
                  <li className="flex items-start gap-3 px-5 py-4">
                    <Icon name="pin" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--amber)]" />
                    <div>
                      <p className="font-display text-[10px] uppercase tracking-[0.2em] text-white/40">
                        Location
                      </p>
                      <address className="mt-1 not-italic text-[14px] leading-[1.6] text-white/85">
                        {COMPANY.addressLines.map((l) => (
                          <span key={l} className="block">
                            {l}
                          </span>
                        ))}
                      </address>
                      <a
                        href={COMPANY.mapLink}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-2 inline-flex items-center gap-1.5 font-display text-[10.5px] uppercase tracking-[0.14em] text-[var(--amber)] hover:text-white"
                      >
                        Open in maps
                        <Icon name="arrow" className="h-3 w-3" />
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 px-5 py-4">
                    <Icon name="phone" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--amber)]" />
                    <div>
                      <p className="font-display text-[10px] uppercase tracking-[0.2em] text-white/40">
                        Phone
                      </p>
                      <a
                        href={`tel:${COMPANY.phoneHref}`}
                        className="mt-1 block font-display text-[17px] font-semibold text-white hover:text-[var(--amber)]"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Chat with Ambush Contractors on WhatsApp at ${COMPANY.phoneDisplay}`}
                        className="mt-1 inline-flex items-center gap-1.5 text-[12.5px] text-white/60 hover:text-white"
                      >
                        <Icon name="whatsapp" className="h-3.5 w-3.5" />
                        Also on WhatsApp
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 px-5 py-4">
                    <Icon name="mail" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--amber)]" />
                    <div>
                      <p className="font-display text-[10px] uppercase tracking-[0.2em] text-white/40">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="mt-1 block text-[14px] text-white/85 hover:text-[var(--amber)]"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 px-5 py-4">
                    <Icon name="clock" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--amber)]" />
                    <div>
                      <p className="font-display text-[10px] uppercase tracking-[0.2em] text-white/40">
                        Office hours
                      </p>
                      <p className="mt-1 text-[14px] leading-[1.6] text-white/85">
                        {COMPANY.hours}
                      </p>
                      <p className="mt-1 text-[12.5px] text-white/45">
                        Sundays & public holidays: closed
                      </p>
                    </div>
                  </li>
                </ul>
                <div className="border-t border-white/15 px-5 py-4">
                  <BlueprintDivider tone="dark" label="Site visits by appointment" />
                </div>
              </div>

              {/* MAP */}
              <div className="mt-6 border border-[var(--line)] bg-white">
                <div className="flex items-center justify-between px-5 py-3.5">
                  <p className="font-display text-[10px] uppercase tracking-[0.2em] text-[var(--steel)]">
                    Find us — Kiambu Road
                  </p>
                  <a
                    href={COMPANY.mapLink}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-display text-[10px] uppercase tracking-[0.14em] text-[var(--navy)] underline decoration-[var(--amber)] decoration-2 underline-offset-4"
                  >
                    Directions
                  </a>
                </div>
                <iframe
                  title="Map showing Ambush Contractors and Builders Ltd on Kiambu Road, before Kiambu Polytechnic"
                  src={COMPANY.mapEmbed}
                  width="100%"
                  height="320"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                  allowFullScreen
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* HOW WE RESPOND */}
      <section className="border-t border-[var(--line)] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-16">
          <SectionHeading
            eyebrow="What happens next"
            title="From enquiry to quote in three steps"
            size="sm"
          />
          <ol className="mt-8 grid gap-px bg-[var(--line)] sm:grid-cols-3">
            {[
              ['01', 'We call you back', 'Within one working day, to confirm scope and book a site visit.'],
              ['02', 'Site visit', 'Usually within 48 hours. We measure, photograph and check access.'],
              ['03', 'Itemised quote', 'Issued within 5–7 days, with exclusions listed on their own page.'],
            ].map(([n, t, d]) => (
              <li key={n} className="bg-white p-6">
                <span className="font-display text-[24px] font-bold text-[var(--line)]">{n}</span>
                <h3 className="mt-2 font-display text-[14px] font-semibold uppercase tracking-[0.08em] text-[var(--navy)]">
                  {t}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--steel)]">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
