import { asset } from '../lib/asset'

import { COMPANY } from './site'

export const SERVICES = [
  {
    id: 'residential',
    title: 'Residential Construction',
    icon: 'home',
    category: 'Residential',
    summary:
      'New homes, maisonettes, bungalows and multi-unit developments built to spec, on budget and on schedule.',
    description:
      'From site clearance and foundation works to roofing, finishes and handover, we deliver homes that are structurally sound and easy to live in. Our team manages approvals, materials and site labour so you have one accountable contractor instead of five.',
    points: [
      'New builds, extensions and additional units',
      'Foundation, slab and structural works',
      'Roofing, plaster, tiling and joinery',
      'Water, drainage and electrical coordination',
    ],
    timeline: '4 – 12 months typical',
  },
  {
    id: 'commercial',
    title: 'Commercial Construction',
    icon: 'building',
    category: 'Commercial',
    summary:
      'Offices, retail, warehouses, hostels and mixed-use developments delivered with tight programme control.',
    description:
      'We build for businesses that cannot afford downtime. Commercial works are phased, documented and inspected at every stage, with clear reporting on cost, progress and risk so your project stays bankable and your opening date holds.',
    points: [
      'Offices, shops, godowns and workshops',
      'Structural steel, concrete frames and cladding',
      'Fit-out, partitions and shopfronts',
      'Phase handover so trading starts earlier',
    ],
    timeline: '6 – 18 months typical',
  },
  {
    id: 'renovation',
    title: 'Renovation & Refurbishment',
    icon: 'wrench',
    category: 'Renovation',
    summary:
      'Upgrades, extensions and remedial works that modernise existing buildings without starting from scratch.',
    description:
      'Older buildings often need structural repair, re-planning and new services rather than demolition. We survey first, price honestly and carry out the work in stages so occupants can stay on site wherever it is safe to do so.',
    points: [
      'Structural repairs and strengthening',
      'Kitchen, bathroom and interior upgrades',
      'Roof replacement and waterproofing',
      'Office and retail re-fit',
    ],
    timeline: '3 weeks – 5 months typical',
  },
]

export const PROJECTS = [
  {
    id: 'runda-maisonette',
    /* Change these values only. The photo file names never change, so a new
       photo just overwrites the old one in public/images/. */
    title: 'Four-Bedroom Maisonette',
    category: 'Residential',
    price: 'From KSh 12,500,000', // <- your real figure
    specs: { type: 'Maisonette', plot: '0.25 acre', built: '210 m²' },
    design: asset('/images/runda-maisonette-design.jpg'),
    build: asset('/images/runda-maisonette-build.jpg'),
    after: asset('/images/runda-maisonette-after.jpg'),
    designAlt: '3D design of the four-bedroom maisonette in Runda',
    buildAlt: 'The same maisonette under construction in Runda',
    afterAlt: 'The completed four-bedroom maisonette in Runda',
    /* not shown on the cards any more, kept for SEO and future sections */
    location: 'Runda, Nairobi',
    year: 2023,
    timeline: '9 months',
    duration: 'Feb 2023 – Nov 2023',
    scope: 'Demolition of old bungalow, new build to completion',
    summary:
      'Designed and built from foundation to handover in nine months, keeping the mature trees and reusing the existing boundary wall.',
    contract: 'New build',
    stats: [
      ['Site area', '0.25 acre'],
      ['Floors', '2'],
      ['Handover', 'On schedule'],
    ],
  },
  {
    id: 'town-office-block',
    title: 'Three-Storey Office Block',
    category: 'Commercial',
    price: 'From KSh 48,000,000', // <- your real figure
    specs: { type: 'Commercial block', plot: '0.5 acre', built: '1,850 m²' },
    design: asset('/images/town-office-block-design.jpg'),
    build: asset('/images/town-office-block-build.jpg'),
    after: asset('/images/town-office-block-after.jpg'),
    designAlt: '3D design of the three-storey office block',
    buildAlt: 'The same office block under construction in Nairobi',
    afterAlt: 'The completed three-storey office block in Nairobi',
    location: 'Nairobi',
    year: 2022,
    timeline: '14 months',
    duration: 'Mar 2022 – May 2023',
    scope: 'New commercial block, 1,850 m² rentable',
    summary:
      'Taken from concept render to a three-storey block with ground-floor retail; phased handover let the client let the ground floor early.',
    contract: 'New build',
    stats: [
      ['Rentable area', '1,850 m²'],
      ['Phases', '3'],
      ['Defects at handover', '0 critical'],
    ],
  },
  {
    id: 'westlands-refit',
    title: 'Open-Plan Office Refurbishment',
    category: 'Renovation',
    price: 'From KSh 9,800,000', // <- your real figure
    specs: { type: 'Office refit', plot: 'Floor plate', built: '640 m²' },
    design: asset('/images/westlands-refit-design.jpg'),
    build: asset('/images/westlands-refit-build.jpg'),
    after: asset('/images/westlands-refit-after.jpg'),
    designAlt: 'Interior 3D design of the open-plan office in Westlands',
    buildAlt: 'The same floor during refurbishment in Westlands',
    afterAlt: 'The completed open-plan office in Westlands',
    location: 'Westlands, Nairobi',
    year: 2024,
    timeline: '11 weeks',
    duration: 'Jun 2024 – Sep 2024',
    scope: 'Full interior refit while the client remained in occupation',
    summary:
      'A dated 1990s floor plate, stripped back to the concrete and rebuilt to the design render — exposed services, glass meeting rooms and new power and data throughout — working nights where needed.',
    contract: 'Refurbishment',
    stats: [
      ['Floor area', '640 m²'],
      ['Working nights', '38'],
      ['Business downtime', 'None'],
    ],
  },
  {
    id: 'retail-block',
    title: 'Retail & Office Conversion',
    category: 'Commercial',
    price: 'From KSh 21,000,000', // <- your real figure
    specs: { type: 'Retail & offices', plot: '0.3 acre', built: '780 m²' },
    design: asset('/images/retail-block-design.jpg'),
    build: asset('/images/retail-block-build.jpg'),
    after: asset('/images/retail-block-after.jpg'),
    designAlt: '3D design of the retail and office block in Ruiru',
    buildAlt: 'The same retail block under construction in Ruiru',
    afterAlt: 'The completed retail and office block in Ruiru',
    location: 'Ruiru, Nairobi',
    year: 2021,
    timeline: '7 months',
    duration: 'Aug 2021 – Mar 2022',
    scope: 'Derelict filling station converted to retail and offices',
    summary:
      'Designed, permitted and built as four retail units with offices above, delivered under a design-and-build contract from render through to opening day.',
    contract: 'Conversion',
    stats: [
      ['Units', '4 retail + 3 offices'],
      ['Contract', 'Design & build'],
      ['Reused structure', '82%'],
    ],
  },
]

export const PROJECT_CATEGORIES = ['All', 'Residential', 'Commercial', 'Renovation']

export const TESTIMONIALS = [
  {
    id: 'grace',
    name: 'Grace Wanjiru',
    role: 'Homeowner · Runda',
    photo: asset('/images/client-grace.jpg'),
    rating: 5,
    quote:
      'Their quantity surveyor walked me through every line of the bill before we signed, and the final account matched the contract sum. I have never had that with a contractor in Kenya.',
    project: 'Four-bedroom maisonette, 2023',
  },
  {
    id: 'david',
    name: 'David Otieno',
    role: 'Property Developer · Nairobi',
    photo: asset('/images/client-david.jpg'),
    rating: 5,
    quote:
      'Ambush handed over the ground floor three weeks before the contract date, which let us sign a tenant early. The weekly progress reports were short, honest and always on time.',
    project: 'Commercial office block, 2023',
  },
  {
    id: 'anita',
    name: 'Anita Kariuki',
    role: 'Operations Director · Westlands',
    photo: asset('/images/client-anita.jpg'),
    rating: 5,
    quote:
      'We kept working on site while they demolished and rebuilt the floor around us. Eight weeks, no lost trading days, and the site was swept clean every single morning.',
    project: 'Office refurbishment, 2024',
  },
  {
    id: 'samuel',
    name: 'Samuel Mutiso',
    role: 'Agribusiness Owner · Kiambu Road',
    photo: asset('/images/client-samuel.jpg'),
    rating: 4,
    quote:
      'The rain pushed the roof programme back by two weeks and they told me early rather than hiding it. Workmanship on the steel canopy is excellent, and the warranty follow-up was fast.',
    project: 'Retail & office conversion, 2022',
  },
]

export const STANDARDS_CONTACT = COMPANY
