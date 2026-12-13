import { Route, Routes, Link, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/WhatsAppButton'
import { ScrollManager, RestoreOnMount } from './components/ScrollManager'
import { Seo } from './components/Seo'
import { Button } from './components/UI'
import Home from './pages/Home'
import Services from './pages/Services'
import Projects from './pages/Projects'
import About from './pages/About'
import Testimonials from './pages/Testimonials'
import Standards from './pages/Standards'
import Contact from './pages/Contact'

const PAGE_META = {
  '/': {
    title: 'Building Contractor — Countrywide',
    description:
      'Ambush Contractors and Builders Ltd is an NCA-1 registered building contractor working countrywide across Kenya. Residential, commercial and renovation construction with fixed-price contracts and milestone payments.',
  },
  '/services': {
    title: 'Construction Services',
    description:
      'Residential construction, commercial construction and renovation services across Kenya. Itemised quotes, programmed works and fixed-price contracts.',
  },
  '/projects': {
    title: 'Completed Projects Gallery',
    description:
      'Design, construction and completed photos of residential, commercial and renovation projects by Ambush Contractors and Builders Ltd across Kenya, with timelines and scope summaries.',
  },
  '/about': {
    title: 'About Ambush Contractors',
    description:
      'A site-led building contractor working countrywide across Kenya. Our history, team structure and the commitments we are judged on.',
  },
  '/testimonials': {
    title: 'Client Testimonials',
    description:
      'Reviews from homeowners, developers and operations managers across Kenya who have built with Ambush Contractors and Builders Ltd.',
  },
  '/standards': {
    title: 'Our Standards, Certifications & FAQ',
    description:
      'NCA registration, ISO 9001 and 45001 certifications, licences and industry memberships of Ambush Contractors and Builders Ltd — plus answers on payment, timelines and warranties.',
  },
  '/contact': {
    title: 'Contact & Request a Quote',
    description:
      'Request a construction quote from Ambush Contractors and Builders Ltd. Office on Kiambu Road, before Kiambu Polytechnic. Call +254 723 605 337.',
  },
}

function PageMeta({ path }) {
  const meta = PAGE_META[path] || PAGE_META['/']
  return <Seo title={meta.title} description={meta.description} />
}

function NotFound() {
  return (
    <section className="bg-[var(--navy)] text-white">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 text-center">
        <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[var(--amber)]">
          404
        </p>
        <h1 className="mt-4 font-display text-[34px] font-bold uppercase tracking-[-0.02em] sm:text-[48px]">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-[1.7] text-white/60">
          That page is not on our drawings. Head back to the home page or ask us for a
          quote.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="primary">
            Back to home
          </Button>
          <Link
            to="/contact"
            className="inline-flex items-center border border-white/25 px-6 py-4 font-display text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white hover:border-white/60"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const hasOwnHeader = pathname === '/'

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--amber)] focus:px-4 focus:py-2 focus:font-display focus:text-[12px] focus:uppercase focus:tracking-[0.1em] focus:text-[var(--navy)]"
      >
        Skip to content
      </a>
      <RestoreOnMount />
      <ScrollManager />
      {!hasOwnHeader && <Navbar />}
      <main id="main" className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <PageMeta path="/" />
                <Home />
              </>
            }
          />
          <Route
            path="/services"
            element={
              <>
                <PageMeta path="/services" />
                <Services />
              </>
            }
          />
          <Route
            path="/projects"
            element={
              <>
                <PageMeta path="/projects" />
                <Projects />
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <PageMeta path="/about" />
                <About />
              </>
            }
          />
          <Route
            path="/testimonials"
            element={
              <>
                <PageMeta path="/testimonials" />
                <Testimonials />
              </>
            }
          />
          <Route
            path="/standards"
            element={
              <>
                <PageMeta path="/standards" />
                <Standards />
              </>
            }
          />
          <Route
            path="/our-standards"
            element={
              <>
                <PageMeta path="/standards" />
                <Standards />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <PageMeta path="/contact" />
                <Contact />
              </>
            }
          />
          <Route
            path="*"
            element={
              <>
                <PageMeta path="/" />
                <NotFound />
              </>
            }
          />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
