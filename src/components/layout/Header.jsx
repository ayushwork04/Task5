import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap.js'
import { setHeaderInk } from '../../lib/headerInk.js'

export default function Header() {
  const menu = useRef(null)
  const progress = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setHeaderInk(pathname === '/' ? 'heatwave' : 'default')
  }, [pathname])

  useGSAP(() => {
    gsap.to(progress.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.4 },
    })
  }, { dependencies: [pathname], revertOnUpdate: true })

  const closeMenu = () => menu.current.close()

  return (
    <>
      <header className="site-header" data-section-id="shared-header">
        <span ref={progress} className="scroll-progress" aria-hidden="true" />
        <Link to="/" className="brand">
          <img data-editable="shared-header-logo" className="brand-logo" src="/images/logo.svg" alt="" width="64" height="64" />
          <span data-editable="shared-header-name" className="brand-name">Softspin</span>
        </Link>
        <nav className="site-nav" aria-label="Main">
          <Link to="/#forecasts"><span data-editable="shared-header-nav-forecasts">Forecasts</span></Link>
          <Link to="/#churnhouse"><span data-editable="shared-header-nav-churnhouse">Churnhouse</span></Link>
          <Link to="/#build"><span data-editable="shared-header-nav-build">Build</span></Link>
          <Link to="/#collection"><span data-editable="shared-header-nav-collection">Collection</span></Link>
        </nav>
        <div className="header-actions">
          <Link to="/#build" className="pill-button">
            <span data-editable="shared-header-cta">Build a cone</span>
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <button type="button" className="menu-toggle" aria-label="Open menu" onClick={() => menu.current.showModal()}>
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Native modal dialog: traps focus, closes on Escape, returns focus to the toggle. */}
      <dialog ref={menu} className="mobile-menu" data-section-id="shared-mobile-menu" aria-label="Menu">
        <div className="mobile-menu-bar">
          <span data-editable="shared-mobile-menu-name" className="brand-name">Softspin</span>
          <button type="button" className="menu-toggle" aria-label="Close menu" onClick={closeMenu}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav className="display" aria-label="Mobile">
          <Link to="/#forecasts" onClick={closeMenu}><span data-editable="shared-mobile-menu-forecasts">Forecasts</span></Link>
          <Link to="/#churnhouse" onClick={closeMenu}><span data-editable="shared-mobile-menu-churnhouse">Churnhouse</span></Link>
          <Link to="/#build" onClick={closeMenu}><span data-editable="shared-mobile-menu-build">Build a cone</span></Link>
          <Link to="/#collection" onClick={closeMenu}><span data-editable="shared-mobile-menu-collection">Collection</span></Link>
          <Link to="/stockists" onClick={closeMenu}><span data-editable="shared-mobile-menu-stockists">Stockists</span></Link>
          <Link to="/contact" onClick={closeMenu}><span data-editable="shared-mobile-menu-contact">Contact</span></Link>
        </nav>
      </dialog>
    </>
  )
}
