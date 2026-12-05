import { ContactForm } from '../components/ContactForm';
import { ARCLogo } from '../components/ARCLogo';
import { Seo } from '../components/Seo';

const HEALTH_CHECK = 'https://arcready-itgc.vercel.app';
const CALENDLY = 'https://calendly.com/michael-arcready/30min';

const SERVICES = [
  {
    title: 'Audit readiness',
    body: 'When an external audit, an ICFR review, or a board request is on the way, the hard part is the evidence. We look at the control environment and the documents behind it, then set out what to fix and in what order. The aim is a file that is ready when the auditors arrive.',
  },
  {
    title: 'ITGC, SOC 2 and ISAE 3402',
    body: 'Service organisations and regulated firms are asked to show IT general controls, a SOC 2 report, or an ISAE 3402 report. We prepare the access, change, operations, and development controls those reviews test, and the evidence that supports them.',
  },
  {
    title: 'AI governance',
    body: 'Customers, boards, and regulators ask how AI is governed. We map your current practice to ISO 42001 and the EU AI Act, and list what needs an owner, a record, or a control.',
  },
];

const STEPS = [
  {
    title: 'First conversation',
    body: 'We listen for what is coming: an audit date, a customer questionnaire, a new system, or a control you are unsure of. This conversation has no charge.',
  },
  {
    title: 'Scope',
    body: 'We agree the frameworks, the systems, and the evidence in scope. You know what we will read, and what we will not, before the review starts.',
  },
  {
    title: 'Findings',
    body: 'You receive the gaps in plain language, the risk attached to each one, and an order of work your team can follow.',
  },
  {
    title: 'Support while you close them',
    body: 'If you want it, we stay on to review new evidence, talk with your team, or help you prepare for the auditors. We agree the length of that support at the start.',
  },
];

const FRAMEWORKS = [
  'ITGC',
  'SOX / ICFR',
  'ISAE 3402',
  'SOC 2',
  'COBIT 2019',
  'COSO',
  'NIST CSF',
  'ISO 27001',
  'King V',
  'ISO 42001',
  'EU AI Act',
];

export function HomePage() {
  return (
    <>
      <Seo
        title="ARCReady | Audit readiness before the auditors arrive"
        description="South African GRC consultancy. ARCReady prepares service organisations, banks, insurers and regulated businesses for ITGC, SOC 2, ISAE 3402 and AI governance reviews."
        path="/"
      />

      <section id="home" className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">South Africa</p>
            <h1>Audit readiness before the auditors arrive.</h1>
            <p className="lede">
              ARCReady is a South African GRC consultancy. We help service organisations, mid-sized banks and insurers, and other regulated businesses prepare controls and evidence before an audit begins.
            </p>
            <div className="actions">
              <a className="btn" href={HEALTH_CHECK} target="_blank" rel="noopener noreferrer">
                Open the ITGC Health Check
              </a>
              <a className="btn btn-ghost" href="#contact">Talk to us</a>
            </div>
            <p className="fine">The health check opens arcready-itgc.vercel.app in a new tab.</p>
          </div>
          <div className="hero-panel" aria-hidden="true">
            <ARCLogo width={96} height={86} />
            <p className="brand-name">ARCReady</p>
            <p className="brand-tag">Audit, risk, compliance</p>
          </div>
        </div>
      </section>

      <section className="band" aria-label="Who we work with">
        <div className="container">
          <p className="section-label">Who we work with</p>
          <p>Service organisations, mid-sized banks and insurers, and other regulated mid-market businesses.</p>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <p className="section-label">Services</p>
          <h2>Three ways we help you get ready.</h2>
          <p className="section-intro">
            Each engagement ends with findings your team can act on, in an order that matches the date you are working towards.
          </p>
          <div className="cards">
            {SERVICES.map((service) => (
              <article className="card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="section on-navy">
        <div className="container">
          <p className="section-label">How an engagement works</p>
          <h2>Four parts, agreed up front.</h2>
          <p className="section-intro">
            We agree the scope before we start, and we say so if a smaller piece of work is the better fit.
          </p>
          <ul className="steps">
            {STEPS.map((step, index) => (
              <li className="step" key={step.title}>
                <p className="step-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="credentials" className="section">
        <span id="about" />
        <div className="container credential-grid">
          <div>
            <p className="section-label">Credentials</p>
            <h2>Who leads the work.</h2>
            <p className="section-intro">Michael Mokadi, CA(SA), leads ARCReady.</p>
            <dl className="facts">
              <div>
                <dt className="fact-label">Registration</dt>
                <dd>IRBA-registered chartered accountant</dd>
              </div>
              <div>
                <dt className="fact-label">Practice</dt>
                <dd>About seven years in IT audit, data analytics, and GRC</dd>
              </div>
              <div>
                <dt className="fact-label">Audit work</dt>
                <dd>More than 100 IT audits at BDO South Africa</dd>
              </div>
            </dl>
          </div>
          <div className="panel">
            <h3>Frameworks we work with</h3>
            <ul className="frameworks">
              {FRAMEWORKS.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <p className="note">
              These are frameworks we use in engagements. The list is not a set of certifications held by ARCReady.
            </p>
          </div>
        </div>
      </section>

      <section id="health-check" className="section on-navy">
        <div className="container">
          <p className="section-label">Lead with a check</p>
          <h2>ITGC Health Check</h2>
          <p className="section-intro">
            Before an engagement, you can run the ITGC Health Check. It reviews the IT general controls auditors test: access, change, operations, and development. Sixteen questions, about five minutes, and a short risk report at the end.
          </p>
          <p className="section-intro">
            The check is free to start. A paid version is there when you want more depth.
          </p>
          <div className="actions">
            <a className="btn" href={HEALTH_CHECK} target="_blank" rel="noopener noreferrer">
              Open the ITGC Health Check
            </a>
          </div>
          <p className="fine">Opens arcready-itgc.vercel.app in a new tab.</p>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container contact-grid">
          <div>
            <p className="section-label">Contact</p>
            <h2>Tell us what is coming up.</h2>
            <p className="section-intro">
              An audit date, a customer asking for a report, or an AI system you need to govern. We reply within one business day.
            </p>
            <div className="contact-list">
              <p>
                <span className="fact-label">Email</span>
                <a href="mailto:hello@arcready.co.za">hello@arcready.co.za</a>
              </p>
              <p>
                <span className="fact-label">Call</span>
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer">
                  Book a 30-minute call with Michael Mokadi, CA(SA)
                </a>
              </p>
              <p className="fine">The booking page opens Calendly in a new tab. There is no charge for this first conversation.</p>
            </div>
          </div>
          <div className="panel">
            <h3>Send a message</h3>
            <p>We use this form to reply. The privacy notice says what we keep.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
