import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/* Keeps anchor deep-links working: react-router-path redirects (e.g. /our-standards)
   are restored by the host server; this only strips nothing and is a no-op guard. */
export function RestoreOnMount() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])
  return null
}

export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const t = window.setTimeout(() => {
        const el = document.getElementById(id)
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 110
          window.scrollTo({ top: y, behavior: 'smooth' })
        }
      }, 60)
      return () => window.clearTimeout(t)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}
