import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import { ScrollTrigger, prefersReducedMotion } from '../lib/gsap.js'

export default function SiteLayout() {
  const { pathname, hash, key } = useLocation()

  // Route changes start at the top; "/#section" links scroll to that section.
  useEffect(() => {
    ScrollTrigger.refresh()
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (!target) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const top = target.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  }, [pathname, hash, key])

  return (
    <>
      <a className="skip-link" href="#main" data-section-id="shared-skip">
        <span data-editable="shared-skip-label">Skip to content</span>
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
