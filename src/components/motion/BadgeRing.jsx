import { useEffect, useRef } from 'react'

/**
 * Sets a sentence on a rotating circle. `children` holds the one real,
 * readable text node; the ring is a decorative copy that is rebuilt from it
 * whenever that text changes.
 */
export default function BadgeRing({ children }) {
  const source = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const build = () => {
      const text = `${source.current.textContent.trim()} `
      const letters = [...text].map((letter, i) => {
        const span = document.createElement('span')
        span.textContent = letter
        span.style.transform = `rotate(${(i / text.length) * 360}deg)`
        return span
      })
      ring.current.replaceChildren(...letters)
    }
    build()
    const observer = new MutationObserver(build)
    observer.observe(source.current, { childList: true, characterData: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  return (
    <span className="badge-ring">
      <span ref={source} className="badge-source">{children}</span>
      <span ref={ring} className="badge-letters" aria-hidden="true" />
    </span>
  )
}
