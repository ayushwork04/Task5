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
      <header className="site-header fixed z-[60] inset-x-0 top-0 grid grid-cols-[1fr_auto_1fr] max-[860px]:grid-cols-[1fr_auto] items-center gap-4 px-[var(--gutter)] py-[clamp(0.8rem,1.75vw,1.9rem)] text-[var(--header-ink)] pointer-events-none transition-colors duration-[450ms] ease-linear" data-section-id="shared-header">
        <span ref={progress} className="scroll-progress absolute top-0 left-0 w-full h-[3px] bg-current scale-x-0 origin-left" aria-hidden="true" />
        <Link to="/" className="brand inline-flex items-center justify-self-start gap-[0.8rem] min-w-0">
          <img data-editable="shared-header-logo" className="w-auto max-w-20 h-[clamp(1.75rem,2.4vw,2.4rem)] object-contain" src="/images/logo.svg" alt="" width="64" height="64" />
          <span data-editable="shared-header-name" className="brand-name">Softspin</span>
        </Link>
        <nav className="site-nav flex max-[860px]:hidden gap-[clamp(1.25rem,3vw,3.2rem)] text-[clamp(0.88rem,1.16vw,1.28rem)] font-medium" aria-label="Main">
          <Link to="/#forecasts"><span data-editable="shared-header-nav-forecasts">Forecasts</span></Link>
          <Link to="/#churnhouse"><span data-editable="shared-header-nav-churnhouse">Churnhouse</span></Link>
          <Link to="/#build"><span data-editable="shared-header-nav-build">Build</span></Link>
          <Link to="/#collection"><span data-editable="shared-header-nav-collection">Collection</span></Link>
        </nav>
        <div className="header-actions flex items-center justify-self-end gap-[0.6rem]">
          <Link to="/#build" className="pill-button">
            <span data-editable="shared-header-cta">Build a cone</span>
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <button type="button" className="menu-toggle hidden max-[860px]:grid place-items-center w-11 h-11 border-[1.5px] border-current rounded-full bg-transparent" aria-label="Open menu" onClick={() => menu.current.showModal()}>
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Native modal dialog: traps focus, closes on Escape, returns focus to the toggle. */}
      <dialog ref={menu} className="mobile-menu fixed z-[70] inset-0 flex flex-col w-full max-w-none h-dvh max-h-none m-0 px-[var(--gutter)] pt-4 pb-8 overflow-y-auto border-0 bg-accent text-on-accent" data-section-id="shared-mobile-menu" aria-label="Menu">
        <div className="flex items-center justify-between">
          <span data-editable="shared-mobile-menu-name" className="brand-name">Softspin</span>
          <button type="button" className="menu-toggle hidden max-[860px]:grid place-items-center w-11 h-11 border-[1.5px] border-current rounded-full bg-transparent" aria-label="Close menu" onClick={closeMenu}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav className="display flex flex-col gap-4 my-auto text-[clamp(2.5rem,11vw,4.5rem)]" aria-label="Mobile">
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
