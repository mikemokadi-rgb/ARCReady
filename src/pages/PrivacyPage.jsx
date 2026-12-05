import { PageHero, CTABand } from '../components/ui';
import { usePageMeta, breadcrumb } from '../lib/helpers';
import { INFORMATION_OFFICER, CONTACT_EMAIL, LEAD_RETENTION, CLIENT_DATA_RETENTION } from '../content/site';

const JSONLD = breadcrumb('Privacy and POPIA', '/privacy');

export function PrivacyPage() {
  usePageMeta(
    'Privacy and POPIA notice | ARCReady',
    'What personal information ARCReady collects, why, how long we keep it, and how to ask us to see, correct or delete it.',
    { path: '/privacy', jsonLd: JSONLD }
  );

  return (
    <div className="pg">
      <PageHero
        kicker="Privacy"
        title="Privacy and POPIA notice"
        lead="What we collect, why, how long we keep it, and how to ask us to change or delete it."
      />
      <section className="pg-section pg-section--white">
        <div className="container pg-stack" style={{ maxWidth: '50rem' }}>
          {/* TODO(owner): have this notice reviewed before launch. */}
          <h2 className="pg-h3">Who we are</h2>
          <p>ARCReady is an IT audit readiness and governance consultancy in South Africa. We process personal information under the Protection of Personal Information Act (POPIA).</p>

          <h2 className="pg-h3">Information Officer</h2>
          <p>Our Information Officer is {INFORMATION_OFFICER}. Contact: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>

          <h2 className="pg-h3">What we collect on this website</h2>
          <ul className="checklist">
            <li>Contact form: your name, work email, company, topic and message.</li>
            <li>ITGC Health Check report: your business email, and your name and company if you give them, with your answers and score.</li>
            <li>Analytics cookies, if you accept them in the cookie banner.</li>
          </ul>
          <p>The other free tools run in your browser. What you type into them is not sent to us.</p>

          <h2 className="pg-h3">Why we use it</h2>
          <p>To reply to you, send the report you asked for, and contact you about your result if you agreed to that. We do not sell or share your details.</p>

          <h2 className="pg-h3">How long we keep it</h2>
          <p>Enquiries and Health Check details are deleted after {LEAD_RETENTION}. Client engagement data is deleted after {CLIENT_DATA_RETENTION} by default, as set out in each client's data processing addendum.</p>

          <h2 className="pg-h3">Your rights</h2>
          <p>You can ask to see, correct or delete the personal information we hold about you, and object to direct marketing at any time. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will respond within 30 days. You can also complain to the <a href="https://inforegulator.org.za" target="_blank" rel="noopener">Information Regulator (opens in a new tab)</a>.</p>

          <h2 className="pg-h3">Third parties</h2>
          <p>Our booking calendar is provided by Calendly and loads when you open it, not before. Analytics, through Google Tag Manager, load if you accept them and not otherwise.</p>
        </div>
      </section>
      <CTABand />
    </div>
  );
}
