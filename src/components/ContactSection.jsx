import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CALENDLY_URL, CONTACT_EMAIL } from '../content/site';

const EMPTY = { name: '', company: '', email: '', topic: '', message: '', consent: false };

export function ContactSection() {
  const [tab, setTab] = useState('message');
  const [calendar, setCalendar] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  async function submit(e) {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) err.email = 'Enter a valid email address.';
    if (!form.message.trim()) err.message = 'Tell us in a sentence or two what you need.';
    if (!form.consent) err.consent = 'Please confirm we may use your details to reply.';
    setErrors(err);
    if (Object.keys(err).length) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          company: form.company.trim() || 'Not given',
          email: form.email.trim(),
          industry: 'Not asked',
          size: 'Not asked',
          frameworks: ['Contact form', form.topic || 'General enquiry'],
          answers: { message: form.message.trim() },
          report: {},
        }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  }

  const field = (id, label, input) => (
    <div className="pg-field">
      <label htmlFor={`c-${id}`}>{label}</label>
      {input}
      {errors[id] && <p className="field-error" id={`c-${id}-err`}>{errors[id]}</p>}
    </div>
  );

  return (
    <section className="pg-section pg-section--tint" id="contact" aria-labelledby="contact-h">
      <div className="container pg-split" style={{ alignItems: 'start' }}>
        <div>
          <p className="pg-kicker">Contact</p>
          <h2 className="pg-h2" id="contact-h">Talk to us about your readiness</h2>
          <p className="pg-lead">Send a message or book 30 minutes. We reply within one business day.</p>
          <p>Prefer email? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        </div>
        <div className="contact-panel">
          <div className="contact-tabs" role="tablist" aria-label="How to reach us">
            <button type="button" role="tab" aria-selected={tab === 'message'} onClick={() => setTab('message')}>Send a message</button>
            <button type="button" role="tab" aria-selected={tab === 'calendar'} onClick={() => setTab('calendar')}>Book a call</button>
          </div>

          {tab === 'calendar' && (
            <div role="tabpanel">
              {calendar ? (
                <iframe
                  className="calendly-frame"
                  src={`${CALENDLY_URL}?hide_gdpr_banner=1&primary_color=b8963e&text_color=0f1f3d&background_color=ffffff`}
                  title="Book a 30-minute call with ARCReady"
                />
              ) : (
                <>
                  <p>The booking calendar is provided by Calendly. It loads when you open it, not before.</p>
                  <div className="actions" style={{ marginTop: 'var(--arc-s4)' }}>
                    <button type="button" className="pg-btn pg-btn--navy" onClick={() => setCalendar(true)}>Open the calendar</button>
                  </div>
                </>
              )}
            </div>
          )}

          {tab === 'message' && (
            <div role="tabpanel">
              {status === 'sent' ? (
                <p role="status"><strong>Thank you. Your message has been sent.</strong> We will reply within one business day.</p>
              ) : (
                <form className="pg-form" onSubmit={submit} noValidate>
                  {field('name', 'Name', <input id="c-name" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} />)}
                  {field('company', 'Company (optional)', <input id="c-company" autoComplete="organization" value={form.company} onChange={set('company')} />)}
                  {field('email', 'Work email', <input id="c-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'c-email-err' : undefined} />)}
                  {field('topic', 'What is it about? (optional)', (
                    <select id="c-topic" value={form.topic} onChange={set('topic')}>
                      <option value="">Choose a topic</option>
                      <option>Diagnose package</option>
                      <option>Operate Access package</option>
                      <option>Operate All package</option>
                      <option>A free tool result</option>
                      <option>Something else</option>
                    </select>
                  ))}
                  {field('message', 'Message', <textarea id="c-message" value={form.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-message-err' : undefined} />)}
                  <div>
                    <label className="pg-check">
                      <input type="checkbox" checked={form.consent} onChange={set('consent')} aria-describedby={errors.consent ? 'c-consent-err' : undefined} />
                      <span>ARCReady may use these details to reply to me. See the <Link to="/privacy">privacy notice</Link>.</span>
                    </label>
                    {errors.consent && <p className="field-error" id="c-consent-err">{errors.consent}</p>}
                  </div>
                  {status === 'error' && <p className="field-error" role="alert">The message did not send. Please email {CONTACT_EMAIL} instead.</p>}
                  <button type="submit" className="pg-btn pg-btn--navy" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending' : 'Send message'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
