export const COMPANY = {
  name: 'Ambush Contractors and Builders Ltd',
  short: 'Ambush',
  phoneDisplay: '+254 723 605 337',
  phoneHref: '+254723605337',
  whatsapp: '254723605337',
  email: 'ambushcontractorsltd@gmail.com',
  address: 'Kiambu Road, before Kiambu Polytechnic',
  addressLines: ['Kiambu Road', 'Before Kiambu Polytechnic', 'Kenya'],
  hours: 'Mon – Fri: 8:00am – 5:30pm · Sat: 8:00am – 1:00pm',
  mapEmbed:
    'https://www.google.com/maps?q=Kiambu%20Polytechnic%2C%20Kiambu%20Road%2C%20Kiambu%2C%20Kenya&z=15&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Kiambu+Polytechnic+Kiambu+Road+Kenya',
}

/* Direct WhatsApp chat with the contractor, optionally pre-filled. */
export function whatsappLink(
  message = 'Hello Ambush Contractors, I would like to discuss a construction project.',
) {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`
}

export const PROJECT_TYPES = [
  'Residential construction',
  'Commercial construction',
  'Renovation & fit-out',
  'Design & build',
  'Civil / groundworks',
  'Other',
]

export const BUDGETS = [
  'Under KSh 500,000',
  'KSh 500,000 – 2M',
  'KSh 2M – 5M',
  'KSh 5M – 15M',
  'Above KSh 15M',
  'Not sure yet',
]

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/standards', label: 'Our Standards' },
  { to: '/contact', label: 'Contact' },
]
