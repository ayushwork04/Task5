import { useRef } from 'react'
import MaskLine from '../../motion/MaskLine.jsx'
import HeatwavePanel from './gallery/HeatwavePanel.jsx'
import GoldenHourPanel from './gallery/GoldenHourPanel.jsx'
import MonsoonPanel from './gallery/MonsoonPanel.jsx'
import SunbreakPanel from './gallery/SunbreakPanel.jsx'
import ThunderstormPanel from './gallery/ThunderstormPanel.jsx'
import WhiteoutPanel from './gallery/WhiteoutPanel.jsx'
import { gsap, useGSAP, prefersReducedMotion } from '../../../lib/gsap.js'
import { setHeaderInk } from '../../../lib/headerInk.js'
import { ribbonTo } from '../../../lib/ribbonState.js'

export default function GallerySection() {
  const root = useRef(null)

  useGSAP(() => {
    const track = root.current.querySelector('.gallery-track')
    const panels = gsap.utils.toArray('.panel')
    const title = root.current.querySelector('.gallery-title')
    const still = prefersReducedMotion()

    if (!still) {
      const arriving = { trigger: root.current, start: 'top 65%', end: 'top 8%', scrub: 0.4 }
      gsap.from('.gallery-title .kicker', { autoAlpha: 0, ease: 'none', scrollTrigger: arriving })
      gsap.from('.gallery-title .mask-line', { yPercent: 112, ease: 'power2.out', stagger: 0.12, scrollTrigger: arriving })
    }

    const inkUnderHeader = () => {
      const stage = root.current.getBoundingClientRect()
      if (stage.top > 40 || stage.bottom < 40) return
      const edges = panels.map((panel) => panel.getBoundingClientRect())
      const inkAt = (fraction) => {
        const x = window.innerWidth * fraction
        return panels[edges.findIndex(({ left, right }) => left <= x && right >= x)]?.dataset.ink ?? 'accent'
      }
      setHeaderInk(inkAt(0.46), inkAt(0.08), inkAt(0.91))
      // Once the first panel has covered the title, keep it from showing through the gaps.
      title.classList.toggle('is-covered', edges[0].left < window.innerWidth * 0.27)
    }

    // The panels ride over the fixed title, from just off the right edge.
    const ride = gsap.fromTo(track, { x: () => window.innerWidth }, {
      x: () => window.innerWidth * 0.87 - track.scrollWidth,
      ease: 'none',
      onUpdate: inkUnderHeader,
      scrollTrigger: {
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: still ? true : 0.7,
        invalidateOnRefresh: true,
        onEnter: inkUnderHeader,
        onEnterBack: inkUnderHeader,
      },
    })

    panels.forEach((panel) => {
      const ribbon = panel.querySelector('.ribbon')
      if (still) {
        ribbonTo(ribbon, { end: 1, duration: 0 })
        return
      }
      const inside = { trigger: panel, containerAnimation: ride }
      gsap.from(panel.querySelector('.slide-word-start'), { xPercent: 26, ease: 'none', scrollTrigger: { ...inside, start: 'left right', end: 'right left', scrub: true } })
      gsap.from(panel.querySelector('.slide-word-end'), { xPercent: 48, ease: 'none', scrollTrigger: { ...inside, start: 'left right', end: 'center center', scrub: true } })
      panel.querySelectorAll('.floater').forEach((floater) => {
        const depth = Number(floater.dataset.depth)
        gsap.fromTo(floater, { x: () => window.innerWidth * 0.13 * depth }, { x: () => window.innerWidth * -0.09 * depth, ease: 'none', scrollTrigger: { ...inside, start: 'left right', end: 'right left', scrub: true } })
      })
      ribbonTo(ribbon, { end: 1, ease: 'sine.inOut', scrollTrigger: { ...inside, start: 'left 75%', end: 'left 12%', scrub: true } })
    })
  }, { scope: root })

  return (
    <section ref={root} className="gallery relative bg-gallery" data-page-id="home" data-section-id="home-gallery">
      <div className="gallery-stage sticky top-0 h-dvh overflow-hidden">
        <div className="gallery-title">
          <p data-editable="home-gallery-kicker" className="kicker mb-4 text-pop">The taproom gallery</p>
          <h2 className="display text-[clamp(3rem,9.8vw,11rem)] text-accent">
            <MaskLine><span data-editable="home-gallery-title-1">Six flavours.</span></MaskLine>
            <MaskLine><span data-editable="home-gallery-title-2">One cold tap.</span></MaskLine>
          </h2>
        </div>
        <div className="gallery-track flex h-full w-max items-stretch">
          <HeatwavePanel />
          <GoldenHourPanel />
          <MonsoonPanel />
          <SunbreakPanel />
          <ThunderstormPanel />
          <WhiteoutPanel />
        </div>
      </div>
    </section>
  )
}
