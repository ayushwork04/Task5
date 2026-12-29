import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="relative min-h-[78svh] px-[var(--gutter)] pt-[clamp(7rem,13vw,13rem)] pb-[clamp(6rem,12vw,12rem)]" data-page-id="not-found" data-section-id="not-found-message">
      <p data-editable="not-found-kicker" className="kicker">Page not found</p>
      <h1 data-editable="not-found-title" className="display my-[1.2rem] mb-[1.5rem] text-accent text-[clamp(3.2rem,11.5vw,13rem)]">Lost in fog.</h1>
      <p data-editable="not-found-text" className="page-text max-w-[36rem] text-[clamp(1.05rem,1.35vw,1.4rem)]">There is no forecast at this address.</p>
      <p className="mt-8">
        <Link to="/" className="pill-button">
          <span data-editable="not-found-link">Back to the forecasts</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </p>
    </section>
  )
}
