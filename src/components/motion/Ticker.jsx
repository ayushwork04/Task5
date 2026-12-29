import { useEffect, useRef } from 'react'

const COPIES = 3

/**
 * Endless ticker. The first group is the only editable one; the copies that
 * fill the loop are decorative, carry no field identities and follow its text.
 */
export default function Ticker({ children }) {
  const root = useRef(null)

  useEffect(() => {
    const [source, ...copies] = root.current.children
    const sync = () => {
      copies.forEach((copy) => {
        copy.innerHTML = source.innerHTML
        copy.querySelectorAll('[data-editable]').forEach((node) => node.removeAttribute('data-editable'))
      })
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(source, { childList: true, characterData: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="ticker">
      <div ref={root} className="ticker-track">
        <div className="ticker-group">{children}</div>
        {Array.from({ length: COPIES }, (_, i) => (
          <div key={i} className="ticker-group" aria-hidden="true" />
        ))}
      </div>
    </div>
  )
}
