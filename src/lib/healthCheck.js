import { REFS, FRAMEWORKS, REF_TITLES } from '../content/frameworks';

export const DOMAINS = [
  { id: 'access', name: 'Access to programs and data' },
  { id: 'change', name: 'Change management' },
  { id: 'ops', name: 'IT operations' },
  { id: 'dev', name: 'Development and oversight' },
];

const opts = (strong, partial, absent) => [
  { label: strong, score: 3 },
  { label: partial, score: 1 },
  { label: absent, score: 0 },
];

export const HC_QUESTIONS = [
  { id: 1, domain: 'access', text: 'How is access to key systems granted?', refs: REFS.provisioning,
    options: opts('A formal request, approved by the business owner before the account is created, and the approval is kept', 'Approvals happen by email or in conversation, and are not always kept', 'Accounts are created on request without a recorded approval') },
  { id: 2, domain: 'access', text: 'When someone leaves, how soon is their access removed?', refs: REFS.leavers,
    options: opts('Within the time our policy sets, triggered by HR, and we can prove the date', 'In time, but with no set timeframe or evidence', 'Leavers’ accounts often stay active') },
  { id: 3, domain: 'access', text: 'How often are user access rights on key systems reviewed?', refs: REFS.accessReview,
    options: opts('At least every six months, signed off by the system or business owner', 'Now and then, or without documented sign-off', 'They are not reviewed') },
  { id: 4, domain: 'access', text: 'How is administrator (privileged) access controlled?', refs: REFS.privileged,
    options: opts('Limited to named people, and their activity is reviewed by someone independent', 'Limited to named people, but nobody reviews their activity', 'Held by many people, or shared administrator accounts are used') },
  { id: 5, domain: 'change', text: 'How are changes to production systems approved?', refs: REFS.change,
    options: opts('Every change is tested and approved before it goes live, with a record kept', 'Most changes are approved, but testing and records are inconsistent', 'Changes go live without formal approval') },
  { id: 6, domain: 'change', text: 'Can developers move their own changes into production?', refs: REFS.changeSod,
    options: opts('No. Someone else deploys, or the system blocks it', 'Yes, but deployments are logged and reviewed afterwards', 'Yes, with no review') },
  { id: 7, domain: 'change', text: 'How are emergency changes handled?', refs: REFS.emergency,
    options: opts('Documented and approved after the fact, within a set time', 'Sometimes documented, seldom approved afterwards', 'There is no process for emergency changes') },
  { id: 8, domain: 'ops', text: 'How are backups managed?', refs: REFS.backup,
    options: opts('Scheduled, monitored for failures, and test-restored at least once a year', 'Scheduled, but failures are not always followed up and restores are not tested', 'No regular backups, or nobody checks them') },
  { id: 9, domain: 'ops', text: 'Are scheduled jobs and interfaces monitored?', refs: REFS.jobs,
    options: opts('Yes. Failures raise alerts and are investigated and recorded', 'Someone checks when there is a problem, but nothing is recorded', 'There is no monitoring') },
  { id: 10, domain: 'ops', text: 'How are IT and security incidents handled?', refs: REFS.incidents,
    options: opts('Logged, assigned, resolved and reviewed for root cause', 'Fixed as they happen, with little record', 'There is no incident process') },
  { id: 11, domain: 'dev', text: 'How are new systems or major upgrades put live?', refs: REFS.sdlc,
    options: opts('Requirements, testing and user sign-off are documented before go-live', 'Testing happens, but sign-off is informal', 'Systems go live without formal testing or sign-off') },
  { id: 12, domain: 'dev', text: 'What happens to last year’s IT audit findings?', refs: REFS.findings,
    options: opts('Each has an owner and due date, and is closed with evidence before the next audit', 'They are tracked, but many stay open or come back', 'They are not formally tracked') },
];

// answers: { [questionId]: optionIndex }
export function scoreHealthCheck(answers) {
  const answered = HC_QUESTIONS.map((q) => ({ q, opt: q.options[answers[q.id]] }));
  const domains = DOMAINS.map((d) => {
    const items = answered.filter((a) => a.q.domain === d.id);
    const total = items.reduce((s, a) => s + a.opt.score, 0);
    const max = items.length * 3;
    const scores = items.map((a) => a.opt.score);
    const risk = scores.includes(0) ? 'High' : scores.includes(1) ? 'Medium' : 'Low';
    return { ...d, pct: Math.round((total / max) * 100), risk };
  });
  const total = answered.reduce((s, a) => s + a.opt.score, 0);
  const pct = Math.round((total / (HC_QUESTIONS.length * 3)) * 100);
  const band = pct >= 80 ? 'Audit ready' : pct >= 50 ? 'Partly ready' : 'At risk';
  const gaps = answered.filter((a) => a.opt.score < 3).sort((a, b) => a.opt.score - b.opt.score);
  const highDomains = domains.filter((d) => d.risk === 'High').length;
  const accessRisk = domains.find((d) => d.id === 'access').risk;
  let next;
  if (gaps.length === 0) next = { pkg: 'Period evidence pack', why: 'Your design looks strong. The next challenge is proving controls operated throughout the period.' };
  else if (highDomains >= 2) next = { pkg: 'Diagnose, then Operate All', why: 'Gaps across several domains tend to share one root cause: controls that exist but are not operated between audits.' };
  else if (accessRisk !== 'Low') next = { pkg: 'Diagnose, then Operate Access', why: 'Access gaps are the most common source of repeat ITGC findings, and the fastest to close once the review is operated.' };
  else next = { pkg: 'Diagnose', why: 'A short diagnostic will confirm the root cause of the remaining gaps before you spend on fixing them.' };
  return { pct, band, domains, gaps, next };
}

const FREE_DOMAINS = new Set([
  'gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.co.uk', 'ymail.com', 'rocketmail.com', 'hotmail.com', 'hotmail.co.uk',
  'outlook.com', 'live.com', 'msn.com', 'icloud.com', 'me.com', 'mac.com', 'aol.com', 'proton.me', 'protonmail.com',
  'gmx.com', 'gmx.net', 'mail.com', 'zoho.com', 'yandex.com', 'webmail.co.za', 'mweb.co.za', 'telkomsa.net',
  'vodamail.co.za', 'iafrica.com', 'absamail.co.za', 'lantic.net', 'tempmail.com', 'mailinator.com',
]);

export function emailProblem(email) {
  const e = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return 'Enter a valid email address.';
  if (FREE_DOMAINS.has(e.split('@')[1])) return 'Please use your business email address, not a personal one.';
  return null;
}

function refsText(refs) {
  return Object.entries(refs).map(([fw, codes]) => `${FRAMEWORKS[fw].short} ${codes.join(', ')}`).join('; ');
}

export function buildHealthCheckPdf(JsPDF, { answers, result, name, company }) {
  const doc = new JsPDF({ unit: 'pt', format: 'a4' });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 48;
  const navy = [27, 58, 107];
  const gold = [184, 150, 62];
  let y = 0;

  const header = () => {
    doc.setFillColor(...navy); doc.rect(0, 0, W, 64, 'F');
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(16);
    doc.text('ARCReady', M, 40);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
    doc.text('ITGC Health Check report', W - M, 40, { align: 'right' });
    y = 96;
  };
  const ensure = (h) => { if (y + h > H - 56) { doc.addPage(); header(); } };
  const para = (text, size = 11, color = [40, 44, 56], bold = false) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, W - 2 * M);
    ensure(lines.length * size * 1.35);
    doc.text(lines, M, y); y += lines.length * size * 1.35;
  };

  header();
  para('Your ITGC Health Check', 20, navy, true); y += 4;
  const who = [name, company].filter(Boolean).join(', ');
  para(`${who ? `Prepared for ${who}. ` : ''}Generated ${new Date().toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })}.`, 10, [92, 96, 112]);
  y += 10;

  doc.setFillColor(248, 245, 240); doc.rect(M, y, W - 2 * M, 70, 'F');
  doc.setTextColor(...navy); doc.setFont('helvetica', 'bold'); doc.setFontSize(30);
  doc.text(`${result.pct}%`, M + 16, y + 46);
  doc.setFontSize(14); doc.text(result.band, M + 120, y + 32);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(40, 44, 56);
  doc.text(doc.splitTextToSize(`Recommended next step: ${result.next.pkg}. ${result.next.why}`, W - 2 * M - 136), M + 120, y + 48);
  y += 92;

  para('Score by domain', 13, navy, true); y += 2;
  result.domains.forEach((d) => {
    ensure(20);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(11); doc.setTextColor(40, 44, 56);
    doc.text(d.name, M, y);
    doc.text(`${d.pct}%`, W - M - 90, y, { align: 'right' });
    const c = d.risk === 'High' ? [176, 42, 42] : d.risk === 'Medium' ? [160, 110, 20] : [30, 120, 70];
    doc.setTextColor(...c); doc.setFont('helvetica', 'bold');
    doc.text(`${d.risk} risk`, W - M, y, { align: 'right' });
    y += 18;
  });
  y += 10;

  para('Your answers and where the frameworks expect them', 13, navy, true); y += 2;
  HC_QUESTIONS.forEach((q) => {
    const opt = q.options[answers[q.id]];
    const rating = opt.score === 3 ? 'Strong' : opt.score === 1 ? 'Partial' : 'Absent';
    ensure(70);
    para(`${q.id}. ${q.text}`, 11, [14, 26, 38], true);
    para(`Your answer: ${opt.label}`, 10);
    para(`Rating: ${rating}`, 10, opt.score === 3 ? [30, 120, 70] : opt.score === 1 ? [160, 110, 20] : [176, 42, 42], true);
    para(`Maps to: ${refsText(q.refs)}`, 9, [92, 96, 112]);
    y += 6;
  });

  y += 6;
  para('Reference key', 13, navy, true);
  const used = {};
  HC_QUESTIONS.forEach((q) => Object.entries(q.refs).forEach(([fw, codes]) => { used[fw] = used[fw] || new Set(); codes.forEach((c) => used[fw].add(c)); }));
  Object.entries(used).forEach(([fw, set]) => {
    para(FRAMEWORKS[fw].label, 10, [14, 26, 38], true);
    [...set].forEach((c) => para(`${c}  ${REF_TITLES[fw]?.[c] || ''}`, 9, [92, 96, 112]));
    y += 4;
  });
  para('Indicative mapping by ARCReady using each standard’s clause, control or criterion numbers. This self-assessment is based on your answers only and is not an audit opinion.', 9, [92, 96, 112]);

  y += 10;
  ensure(60);
  doc.setDrawColor(...gold); doc.setLineWidth(2); doc.line(M, y, W - M, y); y += 20;
  para('Talk to us about your result: book a 30-minute call at calendly.com/michael-arcready/30min or email hello@arcready.co.za', 11, navy, true);
  return doc;
}
