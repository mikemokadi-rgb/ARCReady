import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';

export function PrivacyPage() {
  return (
    <article className="page">
      <Seo
        title="Privacy notice | ARCReady"
        description="How ARCReady handles personal information from the website contact form, call booking, and analytics, under POPIA."
        path="/privacy"
      />
      <div className="container prose">
        <p className="eyebrow">POPIA</p>
        <h1>Privacy notice</h1>
        <p>
          This notice explains how ARCReady handles personal information collected on this website. It is written for the Protection of Personal Information Act 4 of 2013 (POPIA).
        </p>
        <p>Last updated: 5 December 2026.</p>

        <h2>Who we are</h2>
        <p>
          ARCReady is a GRC, IT audit readiness, and AI governance consultancy in South Africa. Michael Mokadi, CA(SA), leads the practice. For privacy requests, email <a href="mailto:hello@arcready.co.za">hello@arcready.co.za</a>.
        </p>
        <p className="placeholder">
          Placeholder: the name of the registered Information Officer is not published on this page yet. Until ARCReady confirms that name, send privacy requests to hello@arcready.co.za.
        </p>

        <h2>What we collect</h2>
        <p>If you use the contact form, we collect:</p>
        <ul>
          <li>your name</li>
          <li>your organisation</li>
          <li>your email address</li>
          <li>the topic you select</li>
          <li>your message</li>
          <li>your confirmation that we may use these details to reply</li>
        </ul>
        <p>
          You can email us instead of using the form. If you use the form, those fields are required so we know who to reply to and what you need. We do not ask for special personal information, and we ask you not to include it in the message.
        </p>
        <p>
          If you book a call, you enter details on Calendly. That information is collected by Calendly under its own notice: <a href="https://calendly.com/privacy" target="_blank" rel="noopener noreferrer">calendly.com/privacy</a>.
        </p>

        <h2>Why we use it</h2>
        <p>
          We use enquiry details to reply to you and, if you ask, to arrange an engagement. We do not sell personal information. Writing to us does not add you to a mailing list.
        </p>

        <h2>How long we keep it</h2>
        <p className="placeholder">
          Placeholder: a fixed retention period is not set on this page yet. We keep enquiry records for as long as we need them to respond and to keep a record of the conversation, and then we delete them. Ask us if you want a record deleted sooner.
        </p>

        <h2>Who else handles it</h2>
        <p>People and companies who process information for this site:</p>
        <ul>
          <li>Vercel hosts the website.</li>
          <li>Resend delivers the contact form by email, when email delivery is switched on. If it is not switched on, the form does not store your message. The page asks you to email us instead.</li>
          <li>Calendly hosts the booking page.</li>
          <li>Google Tag Manager (container GTM-M3DLRHNL) may load analytics tags on this site.</li>
        </ul>
        <p>
          These providers may process information outside South Africa. We use them to host the site, deliver the enquiry, take bookings, and understand how the site is used.
        </p>
        <p>
          The ITGC Health Check is a separate site at <a href="https://arcready-itgc.vercel.app" target="_blank" rel="noopener noreferrer">arcready-itgc.vercel.app</a>. This notice covers arcready.co.za only.
        </p>

        <h2>Your rights</h2>
        <p>
          You may ask what we hold about you, ask for a correction, or object to the way we use it. Email <a href="mailto:hello@arcready.co.za">hello@arcready.co.za</a>. You may also complain to the Information Regulator of South Africa: <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">inforegulator.org.za</a>.
        </p>
        <p>
          <Link to="/">Back to the home page</Link>
        </p>
      </div>
    </article>
  );
}
