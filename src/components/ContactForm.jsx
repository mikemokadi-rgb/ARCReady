import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const TOPICS = [
  'Audit readiness',
  'ITGC, SOC 2 or ISAE 3402',
  'AI governance',
  'ITGC Health Check',
  'A first conversation',
  'Something else',
];

const EMPTY = {
  name: '',
  organisation: '',
  email: '',
  topic: '',
  message: '',
  consent: false,
  fax: '',
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!values.organisation.trim()) errors.organisation = 'Enter your organisation.';
  if (!values.email.trim()) errors.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter an email address we can reply to.';
  }
  if (!values.topic) errors.topic = 'Select what you need.';
  if (!values.message.trim()) errors.message = 'Enter a short message.';
  if (!values.consent) errors.consent = 'Confirm that we may use these details to reply.';
  return errors;
}

export function ContactForm() {
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverMessage, setServerMessage] = useState('');
  const statusRef = useRef(null);

  useEffect(() => {
    if (status === 'sent' || status === 'error') statusRef.current?.focus();
  }, [status]);

  function update(key, value) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid === 'consent' ? 'consent' : firstInvalid)?.focus();
      setStatus('idle');
      setServerMessage('');
      return;
    }

    setStatus('sending');
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: fields.name.trim(),
          organisation: fields.organisation.trim(),
          email: fields.email.trim(),
          topic: fields.topic,
          message: fields.message.trim(),
          consent: true,
          fax: fields.fax,
        }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setStatus('error');
        setServerMessage(payload?.message || 'We could not send this from the site. Please email hello@arcready.co.za.');
        return;
      }
      setFields(EMPTY);
      setStatus('sent');
      setServerMessage('Message sent. We will reply within one business day.');
    } catch {
      setStatus('error');
      setServerMessage('We could not send this from the site. Please email hello@arcready.co.za.');
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label htmlFor="fax">Fax</label>
        <input
          id="fax"
          name="fax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.fax}
          onChange={(event) => update('fax', event.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="name">Name (required)</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={120}
          value={fields.name}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'name-error' : undefined}
          onChange={(event) => update('name', event.target.value)}
        />
        {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="organisation">Organisation (required)</label>
        <input
          id="organisation"
          name="organisation"
          type="text"
          autoComplete="organization"
          maxLength={160}
          value={fields.organisation}
          aria-invalid={errors.organisation ? 'true' : undefined}
          aria-describedby={errors.organisation ? 'organisation-error' : undefined}
          onChange={(event) => update('organisation', event.target.value)}
        />
        {errors.organisation && <p id="organisation-error" className="field-error">{errors.organisation}</p>}
      </div>

      <div className="field">
        <label htmlFor="email">Email (required)</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          maxLength={200}
          value={fields.email}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? 'email-error' : undefined}
          onChange={(event) => update('email', event.target.value)}
        />
        {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
      </div>

      <div className="field">
        <label htmlFor="topic">What you need (required)</label>
        <select
          id="topic"
          name="topic"
          value={fields.topic}
          aria-invalid={errors.topic ? 'true' : undefined}
          aria-describedby={errors.topic ? 'topic-error' : undefined}
          onChange={(event) => update('topic', event.target.value)}
        >
          <option value="">Select one</option>
          {TOPICS.map((topic) => (
            <option key={topic} value={topic}>{topic}</option>
          ))}
        </select>
        {errors.topic && <p id="topic-error" className="field-error">{errors.topic}</p>}
      </div>

      <div className="field">
        <label htmlFor="message">Message (required)</label>
        <textarea
          id="message"
          name="message"
          maxLength={4000}
          value={fields.message}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
          onChange={(event) => update('message', event.target.value)}
        />
        {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}
      </div>

      <div className="field">
        <div className="check">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={fields.consent}
            aria-invalid={errors.consent ? 'true' : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            onChange={(event) => update('consent', event.target.checked)}
          />
          <label htmlFor="consent">
            I agree that ARCReady may use these details to reply to this enquiry.
          </label>
        </div>
        <p className="fine">Read the <Link to="/privacy">privacy notice</Link>.</p>
        {errors.consent && <p id="consent-error" className="field-error">{errors.consent}</p>}
      </div>

      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending' : 'Send message'}
      </button>

      {(status === 'sent' || status === 'error') && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role={status === 'error' ? 'alert' : 'status'}
          className={status === 'error' ? 'form-status error' : 'form-status'}
        >
          <p>{serverMessage}</p>
        </div>
      )}
    </form>
  );
}
