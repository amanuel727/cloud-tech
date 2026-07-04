import { useActionState } from 'react'
import { useReveal } from '../hooks/useReveal'
import './CTASection.css'

async function submitAction(prevState, formData) {
  const email = formData.get('email')
  if (!email || !email.includes('@')) {
    return { status: 'error', msg: 'Please enter a valid email address.' }
  }
  await new Promise(r => setTimeout(r, 900))
  return { status: 'success', msg: "You're on the list. We'll be in touch soon." }
}

function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitAction, { status: null, msg: '' })

  return (
    <div className="cta-form">
      {state.status === 'success' ? (
        <p className="cta-form__success">{state.msg}</p>
      ) : (
        <form action={formAction} className="cta-form__row" noValidate>
          <input
            name="email" type="email" placeholder="your@email.com"
            className="cta-form__input" disabled={isPending} required
            aria-label="Email address"
          />
          <button type="submit" className="btn-ghost" disabled={isPending}>
            {isPending ? 'Sending…' : 'GET IN TOUCH'} <span className="arrow" aria-hidden="true">›</span>
          </button>
          {state.status === 'error' && (
            <p className="cta-form__error" role="alert">{state.msg}</p>
          )}
        </form>
      )}
    </div>
  )
}

export default function CTASection() {
  const ref = useReveal()

  return (
    <section className="cta" id="contact" aria-label="Call to action">
      <div className="cta__inner reveal" ref={ref}>
        <h2 className="cta__h">
          AI is here. <span className="green">Most will react.</span>
        </h2>
        <h2 className="cta__h">
          The few with a plan <span className="green">will lead.</span>
        </h2>

        <svg className="cta__dash" viewBox="0 0 420 60" fill="none" aria-hidden="true">
          <path d="M20 30 L185 30" stroke="rgba(12,196,129,0.45)" strokeWidth="1" strokeDasharray="4 7"/>
          <circle cx="210" cy="30" r="18" stroke="rgba(12,196,129,0.55)" strokeWidth="1"/>
          <circle cx="210" cy="30" r="7" fill="rgba(12,196,129,0.2)" stroke="rgba(12,196,129,0.7)" strokeWidth="1"/>
          <path d="M235 30 L400 30" stroke="rgba(12,196,129,0.45)" strokeWidth="1" strokeDasharray="4 7"/>
        </svg>

        <h2 className="cta__sub">We build for those few.</h2>

        <ContactForm />
      </div>
    </section>
  )
}
