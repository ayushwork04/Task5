import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="page" data-page-id="not-found" data-section-id="not-found-message">
      <p data-editable="not-found-kicker" className="kicker">Page not found</p>
      <h1 data-editable="not-found-title" className="page-title display">Lost in fog.</h1>
      <p data-editable="not-found-text" className="page-text">There is no forecast at this address.</p>
      <p style={{ marginTop: '2rem' }}>
        <Link to="/" className="pill-button">
          <span data-editable="not-found-link">Back to the forecasts</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </p>
    </section>
  )
}
