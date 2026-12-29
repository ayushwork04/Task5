import { useState } from 'react'
import { useLocation } from 'react-router-dom'

const FIELDS = ['name', 'email', 'requirement']

/** Turns the visitor's own cone choices into a starting note they can edit. */
function noteFromMix(mix) {
  if (!mix) return ''
  const words = (id) => id.replaceAll('-', ' ')
  return `${mix.scoops.map(words).join(' + ')} / ${words(mix.drizzle)} / ${words(mix.topping)}`
}

export default function ContactPage() {
  const { state } = useLocation()
  const [invalid, setInvalid] = useState([])
  const [checked, setChecked] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const { elements } = event.currentTarget
    const missing = FIELDS.filter((name) => !elements[name].validity.valid)
    setInvalid(missing)
    setChecked(missing.length === 0)
    if (missing.length) elements[missing[0]].focus()
  }

  return (
    <div>
      <section data-page-id="contact" data-section-id="contact-intro">
        <p data-editable="contact-kicker">Contact</p>
        <h1>
          <span data-editable="contact-title-1">Make a</span>{' '}
          <span data-editable="contact-title-2">request.</span>
        </h1>
        <p data-editable="contact-text">Orders, events, stocking the cones, or a flavour we have not thought of yet.</p>
        {/* Sample contact details: replace both the visible value and its href. */}
        <div>
          <p>
            <span data-editable="contact-email-label">Email us</span><br />
            <a href="mailto:hello@softspin.example"><span data-editable="contact-email">hello@softspin.example</span></a>
          </p>
          <p>
            <span data-editable="contact-phone-label">Call us</span><br />
            <a href="tel:+15550100"><span data-editable="contact-phone">+1 555 0100</span></a>
          </p>
        </div>
      </section>

      <form data-page-id="contact" data-section-id="contact-form" noValidate onSubmit={submit}>
        <div>
          <label htmlFor="contact-name"><span data-editable="contact-form-name-label">Name</span></label>
          <input id="contact-name" name="name" autoComplete="name" required aria-invalid={invalid.includes('name')} aria-describedby="contact-name-error" />
          <p id="contact-name-error" hidden={!invalid.includes('name')}><span data-editable="contact-form-name-error">Please tell us your name.</span></p>
        </div>
        <div>
          <label htmlFor="contact-email"><span data-editable="contact-form-email-label">Email</span></label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required aria-invalid={invalid.includes('email')} aria-describedby="contact-email-error" />
          <p id="contact-email-error" hidden={!invalid.includes('email')}><span data-editable="contact-form-email-error">Please enter a full email address.</span></p>
        </div>
        <div>
          <label htmlFor="contact-phone"><span data-editable="contact-form-phone-label">Phone (optional)</span></label>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="contact-requirement"><span data-editable="contact-form-requirement-label">What would you like?</span></label>
          <p id="contact-requirement-hint"><span data-editable="contact-form-requirement-hint">If you built a cone, it is already noted here.</span></p>
          <textarea id="contact-requirement" name="requirement" required defaultValue={noteFromMix(state?.mix)} aria-invalid={invalid.includes('requirement')} aria-describedby="contact-requirement-hint contact-requirement-error" />
          <p id="contact-requirement-error" hidden={!invalid.includes('requirement')}><span data-editable="contact-form-requirement-error">Please add a line about what you need.</span></p>
        </div>
        <button type="submit"><span data-editable="contact-form-submit">Check my request</span></button>
        <div role="status">
          <p hidden={!checked}><span data-editable="contact-form-offline">Everything is filled in, but this form is not connected to an inbox yet, so nothing was sent. Please email us instead.</span></p>
        </div>
      </form>
    </div>
  )
}
