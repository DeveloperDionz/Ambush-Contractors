const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  'aria-hidden': 'true',
  focusable: 'false',
}

export function Icon({ name, className = 'w-6 h-6' }) {
  const paths = {
    home: (
      <>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
        <path d="M9.5 21v-6h5v6" />
      </>
    ),
    building: (
      <>
        <path d="M3 21h18" />
        <path d="M6 21V5.5A1.5 1.5 0 0 1 7.5 4h5A1.5 1.5 0 0 1 14 5.5V21" />
        <path d="M14 10h3.5A1.5 1.5 0 0 1 19 11.5V21" />
        <path d="M9 8h2M9 12h2M9 16h2M16.5 14h1M16.5 18h1" />
      </>
    ),
    wrench: (
      <>
        <path d="M14.5 5.5a4 4 0 1 0 4 4L21 7l-3-3-2.5 2.5" />
        <path d="M13 8 4 17a2.1 2.1 0 0 0 3 3l9-9" />
      </>
    ),
    check: <path d="m4.5 12.5 5 5 10-11" />,
    checkCircle: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12.5 2.5 2.5 5-5.5" />
      </>
    ),
    arrow: (
      <>
        <path d="M4 12h15" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    arrowLeft: (
      <>
        <path d="M20 12H5" />
        <path d="m11 18-6-6 6-6" />
      </>
    ),
    phone: (
      <path d="M6.5 3.5h3l1.5 4-2 1.5a11.5 11.5 0 0 0 5 5L15.5 12l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
    ),
    mail: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5.5l3.5 2" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
        <path d="m9 12 2 2 4-4.5" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="9" r="5.5" />
        <path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7" />
      </>
    ),
    document: (
      <>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
        <path d="M14 3v5h5" />
        <path d="M9 13h6M9 17h4" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8.5" r="3.5" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <path d="M16.5 5.5a3 3 0 0 1 0 6" />
        <path d="M17 20a5.5 5.5 0 0 0-2-4.3" />
      </>
    ),
    star: (
      <path
        d="m12 3.5 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.8l6-.8L12 3.5Z"
        fill="currentColor"
        stroke="none"
      />
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="M6 6l12 12M18 6 6 18" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    minus: <path d="M5 12h14" />,
    ruler: (
      <>
        <path d="m3 15 12-12 6 6-12 12-6-6Z" />
        <path d="m7.5 10.5 2 2M11 7l2 2M14.5 3.5l2 2M4 14.5l2 2" />
      </>
    ),
    crane: (
      <>
        <path d="M4 21h9" />
        <path d="M8 21V6" />
        <path d="M8 6 19 4" />
        <path d="M19 4v4" />
        <path d="M4 6h8" />
      </>
    ),
    helmet: (
      <>
        <path d="M3.5 16a8.5 8.5 0 0 1 17 0" />
        <path d="M9 8v8M15 8v8" />
        <path d="M2.5 16h19v2.5h-19z" />
      </>
    ),
    truck: (
      <>
        <path d="M2.5 17V7.5h10V17" />
        <path d="M12.5 10.5H17l3 3.2V17" />
        <circle cx="6.5" cy="18" r="1.8" />
        <circle cx="17" cy="18" r="1.8" />
      </>
    ),
    whatsapp: (
      <path
        d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Zm4.4 12.1c-.2.6-1.2 1.1-1.7 1.2-.5 0-1 0-1.6-.2a10 10 0 0 1-4.9-4.2c-.4-.7-.6-1.5-.5-2.2 0-.5.4-1 .8-1.3.2-.2.5-.2.7-.2h.5c.2 0 .4 0 .5.4l.7 1.6c0 .2 0 .4-.1.5l-.4.6c-.2.2-.2.3-.1.5a7.4 7.4 0 0 0 3 2.6c.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5s0 .8-.1 1Z"
        fill="currentColor"
        stroke="none"
      />
    ),
  }

  return (
    <svg {...base} className={className}>
      {paths[name] || paths.document}
    </svg>
  )
}

export function Stars({ rating = 5, className = 'w-4 h-4' }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-[var(--amber)]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={className}
          aria-hidden="true"
          fill={i < rating ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="m12 3.5 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.8l6-.8L12 3.5Z" />
        </svg>
      ))}
      <span className="sr-only">{rating} out of 5 stars</span>
    </span>
  )
}
