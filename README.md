# ARCReady

Public marketing site for ARCReady, a South African GRC, ITGC audit readiness, and AI governance consultancy.

The ITGC Health Check is a separate site: https://arcready-itgc.vercel.app

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production build is a Vite static site plus one Vercel function at `/api/contact`.

Set `RESEND_API_KEY` on the Vercel project for the contact form to send mail. The sender is `hello@arcready.co.za`, so that address must be verified in Resend. Enquiries go to `NOTIFY_EMAIL`, or to `hello@arcready.co.za` when that variable is not set.

Without `RESEND_API_KEY`, the form tells the visitor to email hello@arcready.co.za. It does not pretend the message was sent.
