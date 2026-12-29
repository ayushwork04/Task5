import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap.js'

/** Masked headline and soft fade-up shared by the simple pages. */
export default function usePageReveal(root) {
  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.from('.mask-line', { yPercent: 112, duration: 0.95, ease: 'expo.out', stagger: 0.1 })
    gsap.from('.page-text, .stockist, .contact-details > *, .contact-form', { opacity: 0, y: 20, duration: 0.7, ease: 'power2.out', stagger: 0.08, delay: 0.25 })
  }, { scope: root })
}
