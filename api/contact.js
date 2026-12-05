/**
 * POST /api/contact
 *
 * Sends an enquiry email when RESEND_API_KEY is set.
 * NOTIFY_EMAIL overrides the inbox. The default inbox is hello@arcready.co.za.
 * The from address must be a sender Resend has verified for the arcready.co.za domain.
 */

const TOPICS = new Set([
  'Audit readiness',
  'ITGC, SOC 2 or ISAE 3402',
  'AI governance',
  'ITGC Health Check',
  'A first conversation',
  'Something else',
]);

const LIMITS = {
  name: 120,
  organisation: 160,
  email: 200,
  message: 4000,
};

function readBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  return req.body;
}

function oneLine(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

function clean(value, max) {
  return oneLine(value).slice(0, max);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Send the form with POST.' });
  }

  const body = readBody(req);
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, message: 'We could not read that message. Please email hello@arcready.co.za.' });
  }

  if (oneLine(body.fax)) {
    return res.status(200).json({ ok: true });
  }

  const name = clean(body.name, LIMITS.name);
  const organisation = clean(body.organisation, LIMITS.organisation);
  const email = clean(body.email, LIMITS.email);
  const topic = oneLine(body.topic);
  const message = String(body.message ?? '').trim().slice(0, LIMITS.message);
  const consent = body.consent === true || body.consent === 'true' || body.consent === 'on';

  if (!name || !organisation || !email || !TOPICS.has(topic) || !message || !consent) {
    return res.status(400).json({
      ok: false,
      message: 'Check your name, organisation, email, topic, message, and consent, then try again.',
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      ok: false,
      message: 'Enter an email address we can reply to.',
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      message: 'The form is not sending mail yet. Please email hello@arcready.co.za and we will reply.',
    });
  }

  const inbox = oneLine(process.env.NOTIFY_EMAIL) || 'hello@arcready.co.za';
  const text = [
    `Name: ${name}`,
    `Organisation: ${organisation}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    '',
    message,
  ].join('\n');

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'ARCReady <hello@arcready.co.za>',
        to: [inbox],
        reply_to: email,
        subject: `ARCReady enquiry: ${topic}`,
        text,
      }),
    });

    if (!sent.ok) {
      console.error('Resend rejected the enquiry', sent.status);
      return res.status(502).json({
        ok: false,
        message: 'We could not send this from the site. Please email hello@arcready.co.za.',
      });
    }
  } catch (error) {
    console.error('Resend request failed', error instanceof Error ? error.message : 'unknown');
    return res.status(502).json({
      ok: false,
      message: 'We could not send this from the site. Please email hello@arcready.co.za.',
    });
  }

  return res.status(200).json({ ok: true });
}
