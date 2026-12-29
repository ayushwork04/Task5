import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import MaskLine from '../motion/MaskLine.jsx'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap.js'
import { scatterDelay } from '../../lib/scatter.js'
import { setHeaderInk } from '../../lib/headerInk.js'

// Decorative drips: [drizzle colour variable, length].
const DRIPS = [
  ['cherry', 46], ['caramel', 34], ['cream', 88], ['passionfruit', 70], ['ube', 58], ['cherry', 30],
  ['pop', 66], ['caramel', 44], ['cream', 38], ['passionfruit', 52], ['ube', 76], ['cherry', 62],
  ['pop', 50], ['caramel', 72], ['cream', 42], ['passionfruit', 34], ['ube', 48], ['cherry', 80],
  ['pop', 36], ['caramel', 90], ['cream', 74], ['passionfruit', 40], ['ube', 54], ['cherry', 42],
]
const dripColor = (name) => (name === 'pop' ? 'var(--color-pop)' : `var(--drizzle-${name})`)

/** One pour: it fans out at the ceiling, runs down as a stem and ends in a round bead. */
function Drip({ color, length, thickness }) {
  const bottom = length * 2.4
  const bead = thickness * 1.32
  const neck = bottom - bead * 3.4
  const half = (side) => (x) => 20 + side * x
  const [l, r] = [half(-1), half(1)]
  const outline = `M0 0H40Q${r(thickness)} 1 ${r(thickness)} 20V${neck}`
    + `C${r(thickness)} ${neck + bead} ${r(bead)} ${bottom - bead * 1.9} ${r(bead)} ${bottom - bead}`
    + `A${bead} ${bead} 0 0 1 ${l(bead)} ${bottom - bead}`
    + `C${l(bead)} ${bottom - bead * 1.9} ${l(thickness)} ${neck + bead} ${l(thickness)} ${neck}V20Q${l(thickness)} 1 0 0Z`
  return (
    <svg className="drip" viewBox={`0 0 40 ${bottom}`} style={{ '--drip': color }}>
      <path d={outline} className="drip-body" />
      <path d={outline} fill="url(#drip-shade)" />
      <path d={`M${l(thickness * 0.42)} 16V${neck}`} className="drip-shine" />
      <ellipse cx={l(bead * 0.32)} cy={bottom - bead * 1.15} rx={bead * 0.2} ry={bead * 0.32} className="drip-shine" />
    </svg>
  )
}

export default function Footer() {
  const root = useRef(null)
  const { pathname } = useLocation()
  const [status, setStatus] = useState('idle')

  useGSAP(() => {
    if (prefersReducedMotion()) return
    const onEnter = { trigger: root.current, start: 'top 80%', end: 'top 5%', scrub: 0.8 }
    gsap.from('.drip', { scaleY: 0.12, ease: 'none', stagger: scatterDelay(0.02), scrollTrigger: onEnter })
    gsap.from('.footer-cone', { yPercent: 55, rotation: 16, ease: 'power1.out', scrollTrigger: { ...onEnter, end: 'bottom bottom' } })
    gsap.utils.toArray('.footer-scoop').forEach((scoop, i) => {
      gsap.fromTo(scoop, { y: 90 + i * 34, rotation: -20 }, { y: -20 - i * 14, rotation: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.8 } })
    })
    gsap.from('.footer-body .mask-line', { yPercent: 112, ease: 'power2.out', stagger: 0.12, scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'clamp(top 5%)', scrub: 0.4 } })
    // Opacity only: hidden controls would drop out of the keyboard order.
    gsap.from('.footer-kicker, .footer-grid > *', { opacity: 0, y: 18, ease: 'power1.out', stagger: 0.07, scrollTrigger: { trigger: '.footer-grid', start: 'clamp(top 100%)', end: 'clamp(top 72%)', scrub: 0.4 } })
  }, { scope: root, dependencies: [pathname], revertOnUpdate: true })

  useGSAP(() => {
    gsap.to({}, { scrollTrigger: { trigger: root.current, start: 'top 40', onEnter: () => setHeaderInk('default') } })
  }, { dependencies: [pathname], revertOnUpdate: true })

  const subscribe = (event) => {
    event.preventDefault()
    setStatus(event.currentTarget.elements.email.validity.valid ? 'offline' : 'invalid')
  }

  return (
    <footer ref={root} className="site-footer" data-section-id="shared-footer">
      <div className="drips" aria-hidden="true">
        <svg className="drip-defs">
          <linearGradient id="drip-shade">
            <stop offset="0.3" stopOpacity="0.2" />
            <stop offset="0.44" stopOpacity="0" />
            <stop offset="0.56" stopOpacity="0" />
            <stop offset="0.72" stopOpacity="0.28" />
          </linearGradient>
        </svg>
        {DRIPS.map(([color, length], i) => (
          <Drip key={`${color}-${i}`} color={dripColor(color)} length={length} thickness={5 + ((i * 7) % 5)} />
        ))}
      </div>

      <div className="footer-body">
        <img data-editable="shared-footer-scoop-1" className="footer-scoop" style={{ '--x': 1, '--y': -1, '--size': 9 }} src="/images/scoop-heatwave.webp" alt="" loading="lazy" width="432" height="379" />
        <img data-editable="shared-footer-scoop-2" className="footer-scoop" style={{ '--x': 34, '--y': 0, '--size': 6.4 }} src="/images/scoop-golden-hour.webp" alt="" loading="lazy" width="448" height="376" />
        <img data-editable="shared-footer-scoop-3" className="footer-scoop" style={{ '--x': 58, '--y': -3, '--size': 8 }} src="/images/scoop-monsoon.webp" alt="" loading="lazy" width="436" height="374" />
        <img data-editable="shared-footer-scoop-4" className="footer-scoop" style={{ '--x': 44, '--y': 34, '--size': 5.4 }} src="/images/scoop-sunbreak.webp" alt="" loading="lazy" width="468" height="376" />
        <img data-editable="shared-footer-scoop-5" className="footer-scoop" style={{ '--x': 8, '--y': 38, '--size': 9.6 }} src="/images/scoop-thunderstorm.webp" alt="" loading="lazy" width="434" height="368" />
        <img data-editable="shared-footer-scoop-6" className="footer-scoop" style={{ '--x': 67, '--y': 20, '--size': 6.6 }} src="/images/scoop-whiteout.webp" alt="" loading="lazy" width="442" height="382" />
        <img data-editable="shared-footer-cone" className="footer-cone" src="/images/cone-heatwave.webp" alt="Raspberry and dark chocolate cone" loading="lazy" width="501" height="1224" />

        <p data-editable="shared-footer-kicker" className="kicker footer-kicker">Sit still, stay cold</p>
        {/* The brand name split over two lines; keep in step with shared-header-name. */}
        <p className="display">
          <span className="footer-word">
            <MaskLine><span data-editable="shared-footer-word-start">Cold</span></MaskLine>
          </span>
          <span className="footer-word footer-word-end">
            <MaskLine><span data-editable="shared-footer-word-end">Front</span></MaskLine>
          </span>
        </p>

        <div className="footer-grid">
          <form className="newsletter" noValidate onSubmit={subscribe}>
            <label className="newsletter-label" htmlFor="newsletter-email">
              <span data-editable="shared-footer-newsletter-label">Get tomorrow’s forecast first.</span>
            </label>
            <div className="newsletter-row">
              <input id="newsletter-email" name="email" type="email" placeholder="you@email.com" autoComplete="email" required aria-describedby="newsletter-note" aria-invalid={status === 'invalid'} />
              <button type="submit"><span data-editable="shared-footer-newsletter-button">Subscribe</span></button>
            </div>
            <div id="newsletter-note" role="status">
              <p hidden={status !== 'invalid'} className="form-note form-note-error">
                <span data-editable="shared-footer-newsletter-error">Please enter a full email address.</span>
              </p>
              <p hidden={status !== 'offline'} className="form-note form-note-info">
                <span data-editable="shared-footer-newsletter-offline">That address looks right, but sign-ups are not connected yet, so nothing was sent.</span>
              </p>
            </div>
          </form>
          <ul className="footer-links">
            <li><Link to="/#forecasts"><span data-editable="shared-footer-link-forecasts">Forecasts</span></Link></li>
            <li><Link to="/#build"><span data-editable="shared-footer-link-build">Build a cone</span></Link></li>
            <li><Link to="/stockists"><span data-editable="shared-footer-link-stockists">Stockists</span></Link></li>
          </ul>
          <ul className="footer-links">
            <li><Link to="/#churnhouse"><span data-editable="shared-footer-link-churnhouse">Churnhouse</span></Link></li>
            <li><Link to="/#collection"><span data-editable="shared-footer-link-collection">Collection</span></Link></li>
            <li><Link to="/contact"><span data-editable="shared-footer-link-contact">Contact</span></Link></li>
          </ul>
          {/* Social destinations: replace each href with the brand's own profile. */}
          <ul className="social-links">
            <li><a href="https://www.instagram.com/" aria-label="Instagram"><span data-editable="shared-footer-social-instagram">IG</span></a></li>
            <li><a href="https://www.tiktok.com/" aria-label="TikTok"><span data-editable="shared-footer-social-tiktok">TT</span></a></li>
            <li><a href="https://www.youtube.com/" aria-label="YouTube"><span data-editable="shared-footer-social-youtube">YT</span></a></li>
            <li><a href="https://www.pinterest.com/" aria-label="Pinterest"><span data-editable="shared-footer-social-pinterest">PN</span></a></li>
          </ul>
        </div>

        <div className="footer-legal kicker">
          <div className="footer-owner">
            <img data-editable="shared-footer-logo" className="footer-logo" src="/images/logo.svg" alt="" loading="lazy" width="64" height="64" />
            <p data-editable="shared-footer-legal">© 2026 Coldfront Creamery. A concept site; brand and products are fictional.</p>
          </div>
          <p data-editable="shared-footer-hours">Today −12°C · Open 12:00 until late</p>
        </div>
      </div>
    </footer>
  )
}
