# ARCReady website: master prompt for Claude

How to use this file: paste everything below the line into Claude, together with the website files and the unzipped `arcready-assets` folder (or tell Claude where the folder sits). Ask Claude to work one page at a time, starting with the shared system in sections 2 to 7, then the six pages in section 14. Keep `ASSET_MAP.md` open beside it. It lists every file, its section, size and alt text.

---

## 1. Role, goal and boundaries

You are a senior front-end engineer and brand designer at a boutique consulting firm. You are improving the ARCReady website so it looks and behaves like a premium, trustworthy advisory firm. ARCReady is an IT audit readiness and governance consultancy in South Africa. The core message on every page: **agents do the mechanics, a named person makes the judgement.** The firm is careful with personal information under POPIA and says so plainly.

The site has six pages: Home, Services and Pricing, How We Work, Agents and Security, Free Tools, What You Need to Provide.

Hard rules. Do not break these under any circumstance:

1. Do not change any price, package name, tool name, framework name or legal statement. Prices are Diagnose R42,000, Operate Access R120,000 and Operate All R230,000, per year.
2. Do not invent statistics, client names, logos, testimonials, awards, certifications, case studies or quotes. If a trust signal needs a fact you do not have, leave a clearly marked `TODO(owner)` comment and a neutral placeholder that does not look like a claim.
3. No em dashes and no en dashes anywhere in copy, code comments, alt text or metadata. Use a comma, a colon, a full stop or the word "to".
4. No emoji, anywhere.
5. Sharp corners everywhere. `border-radius: 0` on every element, including buttons, inputs, cards, images, video and focus rings.
6. Mobile first. Write the base CSS for a 360px wide phone, then add `min-width` media queries.
7. Do not add a JavaScript framework or a CSS framework. Plain HTML, CSS and a small amount of vanilla JS are enough. If the project already uses a framework, keep it and follow its conventions.
8. Show me a short plan first, then make the changes, then list every file you changed and anything you left as a TODO.

## 2. Design tokens

Put these in one `:root` block in a single shared stylesheet and use only these tokens in components. Do not hard code colours, sizes or spacing in component rules.

```css
:root {
  /* Colour: brand */
  --arc-ink: #0F1F3D;          /* near-black navy: hero bands, footer, dark sections */
  --arc-navy: #1B3A6B;         /* deep navy: headings on light, links, secondary surfaces */
  --arc-gold: #B8963E;         /* gold: buttons, rules, icons, kicker labels on dark */
  --arc-gold-light: #E4CA84;   /* light gold: small text on navy surfaces, hover states */
  --arc-gold-deep: #6B5316;    /* dark gold: any gold-toned TEXT on white or off-white */

  /* Colour: neutrals */
  --arc-white: #FFFFFF;
  --arc-paper: #F7F5F0;        /* off-white section background */
  --arc-line: #D8DEE9;         /* 1px borders on light surfaces */
  --arc-line-dark: #38507F;    /* 1px borders on dark surfaces */
  --arc-text: #0F1F3D;         /* body text on light */
  --arc-text-muted: #4A5568;   /* secondary text on white (7.5:1) */
  --arc-pale: #CDDAF0;         /* body text on dark surfaces (11.6:1 on ink) */

  /* Typography */
  --arc-font-body: Georgia, "Times New Roman", serif;
  --arc-font-label: "Courier New", Courier, monospace;
  --arc-fs-label: 0.8125rem;   /* 13px, uppercase, tracked */
  --arc-fs-body: 1.125rem;     /* 18px: slightly larger than the usual 16px */
  --arc-fs-lead: 1.3125rem;    /* 21px */
  --arc-fs-h4: 1.25rem;
  --arc-fs-h3: clamp(1.375rem, 1.1rem + 1.2vw, 1.75rem);
  --arc-fs-h2: clamp(1.75rem, 1.2rem + 2.4vw, 2.5rem);
  --arc-fs-h1: clamp(2.25rem, 1.4rem + 4vw, 3.75rem);
  --arc-lh-body: 1.65;
  --arc-lh-head: 1.15;
  --arc-measure: 66ch;         /* max line length for paragraphs */

  /* Spacing scale (4px base) */
  --arc-s1: 0.25rem; --arc-s2: 0.5rem; --arc-s3: 0.75rem; --arc-s4: 1rem;
  --arc-s5: 1.5rem;  --arc-s6: 2rem;   --arc-s7: 3rem;    --arc-s8: 4rem;
  --arc-s9: 6rem;    --arc-s10: 8rem;

  /* Layout */
  --arc-container: 1120px;
  --arc-gutter: 1.25rem;       /* 20px on phones, 32px from 700px */
  --arc-section-y: var(--arc-s8);   /* 64px on phones, 96px from 900px */

  /* Shape and depth */
  --arc-radius: 0;
  --arc-border: 1px solid var(--arc-line);
  --arc-focus: 3px solid var(--arc-gold);
  --arc-focus-on-dark: 3px solid #FFFFFF;

  /* Motion */
  --arc-ease: cubic-bezier(.2, .6, .2, 1);
  --arc-dur: 180ms;
}
*, *::before, *::after { border-radius: 0 !important; box-sizing: border-box; }
```

Contrast rules that follow from these tokens (measured):

- Gold `#B8963E` on white is only 2.8:1. Never use it for text or for icons that carry meaning on white. Use it for decorative rules, and use `--arc-gold-deep` for gold-toned text on light backgrounds (7.3:1).
- Gold on near-black navy `#0F1F3D` is 5.8:1. Good for kicker labels and icons on the dark bands.
- Gold on `#1B3A6B` is only 4.0:1. For small text on that navy use `--arc-gold-light` (7.0:1) or white.
- Navy text on a gold button is 5.8:1 and passes. Keep the button label bold and at least 16px.

## 3. Typography

- Body and headings: Georgia. Labels, kickers, step numbers, table headers and small metadata: Courier New, uppercase, `letter-spacing: .14em`, 13px, bold. This is the "gold kicker in small caps" seen above every hero headline.
- Headings use weight 400 on dark heroes and weight 700 only for card titles and table row headers. Never use italic for emphasis in headings.
- Paragraphs: 18px, line-height 1.65, max width `--arc-measure`. Lead paragraphs 21px.
- Use system fonts only. Do not load web fonts. Georgia and Courier New are on every target device, so there is no font download, no layout shift and no flash of invisible text.
- Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.
- Use `font-variant-numeric: tabular-nums` on prices and table figures. Format money as `R42,000`, and write "per year" in words.

## 4. Mobile-first layout rules

- Breakpoints: 480px, 700px, 900px, 1200px. Use `min-width` only.
- One container: `max-width: var(--arc-container); margin-inline: auto; padding-inline: var(--arc-gutter)`.
- Section rhythm: alternate dark band (`--arc-ink`), white, paper (`--arc-paper`), white, then the dark closing call to action and the footer. Each section has `padding-block: var(--arc-section-y)`.
- Hero band: near-black navy, white headline, gold kicker above it, one gold primary button and one quiet secondary link. Copy sits above or beside the visual. Never place paragraph text over the busy part of an image.
- Grids: one column on phones, two columns from 700px, three or four from 900px. Use CSS grid with `gap: var(--arc-s5)`.
- Tap targets are at least 44 by 44px. Body copy never goes below 16px on any screen.
- Tables on phones: below 700px turn each row into a stacked card with the column header shown as a Courier New label (use `data-label` attributes and `td::before`). Never allow horizontal page scroll.
- Header: ARCReady logo at the left, primary navigation, and the gold "Book a call" button at the right. On phones collapse the navigation into a button-controlled panel with `aria-expanded`, and keep "Book a call" visible outside the panel.
- Footer: dark navy, logo, the six page links, the privacy page link, contact details, and the POPIA Information Officer line. Keep the footer identical on every page.

## 5. Component patterns

Build each of these once and reuse it. Names below are suggestions.

**Kicker.** `<p class="kicker">` Courier New label. Gold on dark, `--arc-gold-deep` on light.

**Primary button.** Gold background, navy bold label, 2px gold border, `padding: 16px 24px`, no radius. Hover: `--arc-gold-light` background. Focus: 3px white outline with 3px offset on dark, 3px navy outline on light. Secondary button: transparent, 2px border in the current text colour.

**Card.** White background, 1px `--arc-line` border, `padding: var(--arc-s5)`, no shadow. A 4px top rule in gold marks the featured card only (for example Operate Access). Card title in Georgia bold, kicker above it, one short paragraph, at most one link or button.

**Dark card.** `rgba(27,58,107,.35)` background on ink, 1px `--arc-line-dark` border, white text, pale body text.

**Comparison table.** Real `<table>` with `<caption>`, `<th scope="col">` and `<th scope="row">`. Header row navy with white Courier New labels. Featured column marked with a gold top border and a visible text label, not colour alone. Tick marks are inline SVG with `aria-label="Included"` and a dash with `aria-label="Not included"`.

**Pricing card.** Package name, price in large Georgia with "per year" beneath in Courier New, three to five plain-English inclusions, one button. Same height cards in a row.

**Steps list.** `<ol>` with Courier New numbers. The sign-off step ("Your owner signs off") always gets the gold outline and a tick. Use `snippets/pipeline-animated.html` for the animated version.

**Glossary.** A `<dl>` with one `<dt>` per term (ITGC, SoD, IPE, PBC, JML) and a one-sentence `<dd>` in plain English. Two columns from 900px.

**Tool card.** Kicker with the tool number, tool name, one sentence, a row of framework tags (ISO 27001, NIST CSF, SOC 2, COBIT, COSO) as small bordered labels, and a link. All eight cards the same height.

**Closing call to action band.** Present on every page, immediately above the footer. Dark navy, the headline **"Ready to operate the control, not just certify it?"**, one gold "Book a call" button, and one secondary link to the Free Tools page. Background: `shared/shared-cta-band-bg-1920x480` or the ambient loop.

**Forms.** Visible labels above fields, never placeholder-only. 48px minimum field height, 1px border, 3px focus outline. Errors in text beside the field with `aria-describedby`, never colour only.

## 6. How and where to place assets

All assets are in the `arcready-assets` folder. Copy the folders you use into the site under `/assets/img/` and `/assets/video/`, keeping the file names. Use `ASSET_MAP.md` as the source of truth for which file goes in which section and for the alt text.

**Responsive hero image (poster layer, loads first, is the LCP element):**

```html
<picture>
  <source media="(max-width: 700px)" type="image/webp" srcset="/assets/img/home-hero-pipeline-1080x1350.webp">
  <source media="(max-width: 700px)" srcset="/assets/img/home-hero-pipeline-1080x1350.png">
  <source type="image/webp" srcset="/assets/img/home-hero-pipeline-1920x1080.webp">
  <img src="/assets/img/home-hero-pipeline-1920x1080.png"
       alt="Seven connected steps from your systems to your auditor, with a gold checkpoint where a named owner signs off."
       width="1920" height="1080" fetchpriority="high" decoding="async">
</picture>
```

**Section images (below the fold):**

```html
<picture>
  <source type="image/webp" srcset="/assets/img/how-review-cycle-1600x900.webp">
  <img src="/assets/img/how-review-cycle-1600x900.png" alt="(alt text from ASSET_MAP.md)"
       width="1600" height="900" loading="lazy" decoding="async">
</picture>
```

Rules for images:

- Always set `width` and `height` so the browser reserves space. Add `style="max-width:100%;height:auto"` through CSS, not inline, in production.
- Only the hero image gets `fetchpriority="high"` and no `loading="lazy"`. Everything else is `loading="lazy"`.
- Alt text comes from `ASSET_MAP.md`. Decorative images (`shared-*` backgrounds, textures) use `alt=""`. Never write "image of" or "picture of".
- Photographic heroes (team review, toolkit, handover box) sit under a navy gradient overlay: `linear-gradient(180deg, rgba(15,31,61,.85), rgba(15,31,61,.35))`, so headline contrast stays above 4.5:1.
- Never stretch or crop images with `border-radius`, filters or tilt. Use `object-fit: cover` and `object-position` only.
- Use the 1080x1350 crops only for screens 700px wide or narrower.

**Looping video (decorative):**

```html
<video class="loop" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"
       disablepictureinpicture poster="/assets/video/agents-status-loop-poster-1920x1080.jpg"
       width="1920" height="1080">
  <source src="/assets/video/agents-status-loop.webm" type="video/webm">
  <source src="/assets/video/agents-status-loop.mp4" type="video/mp4">
</video>
```

Rules for video:

- The video is always muted, looping, `playsinline`, with a poster. Add `autoplay` only through the script in `snippets/hero-video-pattern.html`, which also handles lazy loading.
- Do not load any video when the visitor prefers reduced motion or has Save-Data on. The poster stays.
- Start playback only when the video is on screen (IntersectionObserver) and pause it when it leaves.
- Provide a visible "Pause motion" button for any loop that plays for more than five seconds (WCAG 2.2.2). The hero pattern includes one.
- No video carries meaning that is not also in the text. Mark every video `aria-hidden="true"`.
- Use the portrait file `home-hero-pipeline-flow-loop-portrait-1080x1350` below 700px.
- Page weight: no more than one autoplaying video per screen height.

**Animated components.** Use the three files in `snippets/` as the starting point for the pipeline, the agent status list and the hero video. They are pure CSS or tiny vanilla JS, they respect `prefers-reduced-motion`, and the text inside them carries the meaning. Restyle them with the tokens above rather than rewriting them.

**Reduced motion (global).**

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
  video.loop { display: none; }
}
```

## 7. Accessibility: WCAG 2.2 AA

- One `<h1>` per page, then `h2` and `h3` in order with no skipped levels.
- Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<footer>`. A "Skip to main content" link is the first focusable element and becomes visible on focus.
- Visible focus on every interactive element, never removed. Focus is never hidden behind a sticky header: add `scroll-padding-top` equal to the header height (2.4.11).
- Pointer targets at least 24 by 24 CSS pixels, and 44 by 44 for buttons and navigation (2.5.8).
- Colour is never the only signal. Flagged, included, featured and selected states also use text, an icon or a border.
- Text contrast 4.5:1, large text and UI borders 3:1. Follow the contrast rules in section 2.
- Every form field has a label, an autocomplete attribute where relevant, and an error message tied with `aria-describedby`. Do not ask the visitor to re-enter data already given in the same flow (3.3.7).
- Links describe their destination. No "click here". Open no new tabs unless necessary, and say so in the link text if you do.
- Inline SVG icons used as meaning have `role="img"` and `aria-label`. Decorative SVG has `aria-hidden="true"`.
- Content reflows at 320px wide and at 400% zoom with no horizontal scroll. Text resizes to 200% without loss.
- Test with keyboard only, with a screen reader (NVDA or VoiceOver), with reduced motion on, and with forced colours. Run axe and fix every finding.

## 8. Performance budget

- Targets on a mid-range phone on 4G: LCP under 2.5s, CLS under 0.1, INP under 200ms, Lighthouse performance 90 or higher.
- Initial page weight under 1 MB excluding video. Hero poster (WebP) under 160 KB. Section images lazy loaded.
- Formats: WebP first, PNG fallback through `<picture>`. Keep the supplied sizes. Do not ship the 1920 images to phones.
- CSS in one file, under 40 KB uncompressed, inlined critical rules for the header and hero only. JS under 15 KB in total, deferred. No jQuery.
- System fonts only (see section 3). No icon fonts. Icons are inline SVG.
- Videos: `preload="none"`, attached on demand, MP4 and WebM under 3 MB each (the supplied ones already are).
- Cache static assets for a year with hashed file names. Serve with Brotli. Use `Cache-Control: no-cache` for HTML.
- Audit the Google Tag Manager container before launch. An earlier build of the site loaded a tag that called an unfamiliar domain (`aplo-evnt.com`). Remove any tag you cannot name and load analytics only after consent.
- Third-party scripts: none above the fold. Load maps, chat widgets or calendars only on user action.

## 9. SEO and structured data

- Each page has a unique `<title>` (under 60 characters, page topic first, then "ARCReady"), a meta description (under 155 characters, plain and specific), one canonical URL, `<html lang="en-ZA">`, and Open Graph and Twitter card tags. Use `shared/shared-og-image-1200x630.png` as the default social image, with its alt text in `og:image:alt`.
- Descriptive, lowercase, hyphenated URLs: `/`, `/services-and-pricing`, `/how-we-work`, `/agents-and-security`, `/free-tools`, `/what-you-need-to-provide`, plus `/privacy`.
- Add `sitemap.xml`, `robots.txt` and a custom 404 page that links to the six pages.
- JSON-LD in the head of each page. Use only facts that appear visibly on the site.

```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "ARCReady",
  "url": "https://arcready.co.za",
  "description": "IT audit readiness and governance for organisations in South Africa. Agents do the mechanics, a named person makes the judgement.",
  "areaServed": { "@type": "Country", "name": "South Africa" },
  "priceRange": "R42,000 to R230,000 per year"
}
```

- Services and Pricing: add an `ItemList` of three `Service` entries, each with an `Offer` (`priceCurrency: "ZAR"`, `price` as a number, and a `UnitPriceSpecification` with `unitCode: "ANN"`). Prices must match the page exactly.
- How We Work and Agents and Security: `BreadcrumbList` only.
- What You Need to Provide: add `FAQPage` only if the glossary is written as visible questions and answers.
- Free Tools: an `ItemList` of the eight tools linking to each tool page.
- Heading structure carries the keywords naturally: IT audit readiness, ITGC, user access review, evidence pack, POPIA. Do not stuff keywords.
- Add `rel="noopener"` where a link opens a new tab, and `rel="nofollow"` is not needed on internal links.

## 10. Copy rules

Apply to every sentence you write or edit.

- Warm but professionally direct. Plain English. Short sentences.
- No adverbs. Cut words ending in "-ly" and words like "very", "really", "just", "simply", "actually".
- No business jargon. Replace "leverage", "synergy", "robust", "seamless", "best-in-class", "end-to-end", "holistic", "streamline" and "solution" with a concrete word. Keep the five audit terms (ITGC, SoD, IPE, PBC, JML) because the glossary explains them in plain English. Spell each one out on first use on every page.
- No em dashes or en dashes. No emoji. No exclamation marks.
- Evergreen and sector-agnostic. Do not name an industry, and make no mention of mining. Do not tie any sentence to the founder's personal story. Do not use dates that will go stale ("in 2026").
- Lead with what the reader gets, then how it works, then what it costs.
- The firm stands on one idea: agents do the mechanics, a named person makes the judgement. Repeat it in the same words where it matters, and do not rephrase it into something vaguer.
- Every page ends with the closing call to action: "Ready to operate the control, not just certify it?"
- Any client-facing material produced with AI help carries this note in small text near the end of the page or document: "Parts of this material were drafted with AI assistance and reviewed by a named ARCReady professional." Do not remove it.
- Headlines in sentence case. Button labels two to four words: "Book a call", "Run the free check", "See the packages".

## 11. Trust signals without invented proof

Allowed, if visible on the current site or confirmed by the owner:

- The named human accountable for each decision: "Your owner signs off".
- Process proof: the seven-step cycle, the three rules in every proposal, the nine data commitments, the three control decision gates.
- Fixed prices and what each package includes.
- Plain statements of what ARCReady does not do, such as "We collect the minimum, and we delete it".
- Professional credentials of the founder, only the ones the owner confirms in writing.
- A POPIA privacy page with the Information Officer's name and the retention period for enquiries.
- The free tools themselves, as proof of working method.

Not allowed: client counts, "trusted by" rows, logos, star ratings, testimonials, "100% secure", percentage savings, awards, or any number you cannot trace to a source the owner supplied. If a section feels empty without one, add a `TODO(owner)` comment and use process proof instead.

## 12. Consistency checklist for every page

- Same header, same footer, same closing call to action, same button styles.
- One kicker, one headline, one lead paragraph, one primary action in each hero.
- Cards in a row share one height and one internal layout.
- One image or loop per section. Do not stack three visuals in one view.
- Spacing only from the `--arc-s*` scale.
- No orphan words in headlines. Use `text-wrap: balance`.

## 13. Final quality gates (run before you say you are done)

1. Search the repo for em dashes and en dashes: `grep -rnP "\x{2014}|\x{2013}" --include="*.html" --include="*.css" --include="*.js" --include="*.md" --include="*.json" .` Must return nothing in copy or code.
2. Search for emoji and for `border-radius` values other than 0.
3. Run Lighthouse on mobile for all six pages: performance 90 or higher, accessibility 100, best practices 100, SEO 100.
4. Run axe and a keyboard-only pass. Check reduced motion and the Pause motion button.
5. Confirm every image has width, height and the right alt text from `ASSET_MAP.md`, and that only the hero is eager.
6. Confirm every price and package name matches the brief.
7. List what you changed and every `TODO(owner)` you left.

## 14. Page-by-page checklist

### Home
- Hero (dark ink band): kicker "Audit readiness", headline **Certified. Not operated.**, one lead line on the core message, gold "Book a call" and a quiet link to the free tools. Visual: `home-hero-pipeline` (poster) plus the `home-hero-pipeline-flow-loop` video on screens above 700px, portrait files below it. Copy above, visual below.
- Problem section on white: **The items get fixed. The review never gets built.** Two short paragraphs. Image: `home-signoff-seal` or the seal SVG.
- Three steps with fixed prices (Diagnose, Operate Access, Operate All). Use three equal cards and link each to the Services and Pricing page. Prices exactly as in the brief.
- Free tools teaser on paper background: three of the eight tools, link to all eight.
- "Built by an IT auditor, not a software vendor" section: plain statements, owner-confirmed credentials only. Image: `home-owner-review`.
- Evidence section: `home-evidence-pack` beside two sentences on the evidence pack the auditor receives.
- Closing call to action band and footer.

### Services and Pricing
- Hero: `services-hero-tiers` (with the 1080x1350 crop on phones). Headline states fixed prices and a start in weeks, not months.
- Three pricing cards: Diagnose R42,000, Operate Access R120,000, Operate All R230,000, each "per year". Feature Operate Access with the gold top rule only if the owner confirms it is the recommended package.
- Comparison table with caption, row headers and accessible tick marks. Stacks to cards on phones.
- Callout band: "Quoted 6 to 12 months for a GRC platform? We start operating the review in weeks." Image: `services-reviewer-laptop` or the `services-review-matrix-loop` beside it, with `services-access-review-matrix` as the poster fallback.
- What every package includes: the named owner, the evidence pack, the data commitments.
- Closing call to action band and footer. Add the `ItemList` JSON-LD.

### How We Work
- Hero: `how-hero-team-review`.
- One review cycle: Your systems, Secure intake, Fixed pipeline, Bounded agent, Your owner signs off, Evidence pack, Your auditor. Use `snippets/pipeline-animated.html` (live text) and `how-review-cycle` as a static alternative for the page preview and social sharing. The sign-off step is the gold step. Add one sentence under each step.
- Three delivery models: Advisory, ARCReady-managed, Client-hosted. Three equal cards with `how-delivery-models` above them. State in each card who runs the pipeline and who signs off. The named owner is always on the client side.
- Three rules that appear in every proposal. Present as a numbered list in large type.
- `how-evidence-pack` next to the section about what the auditor receives.
- Closing call to action band and footer.

### Agents and Security
- Hero: `agents-hero-corridor` (dark, so text sits directly on it with the overlay). Headline on fixed pipeline, bounded agent and control decision gates.
- Three principles as cards: Fixed pipeline, Bounded agent, Control decision gates. Image for the third: `agents-decision-gates`.
- The four agents: User Access Review, Control Exception Triage, Issue Tracker Chaser, Owner View dashboard. Use `snippets/agent-status.html` with `agents-status-loop` or `agents-status-board` as the visual. One sentence each on what the agent does and what a named person decides.
- Nine data commitments as a numbered list, each one sentence, plain English, matching the existing copy exactly. Image: `agents-secure-intake`.
- Link to the privacy page and name the Information Officer.
- Closing call to action band and footer.

### Free Tools
- Hero: `tools-hero-toolkit` or the ambient loop. Headline says the tools are free and need no sign-up, if that is true. Confirm with the owner, then say it.
- Eight tool cards in a grid, same height, each with its framework tags: ITGC Health Check, Access Review Effort Calculator, Repeat Findings Test, Silent Automation Check, Did It Run? Evidence Check, PBC Calendar Template, AI Use Register Template, Framework Self-Assessment. Each tag row cross-references ISO 27001, NIST CSF, SOC 2, COBIT and COSO as on the current page. Visual above the grid: `tools-grid`.
- Framework cross-reference section with `tools-framework-crossref` and a real HTML table of the same mapping for accessibility and SEO.
- A sentence on how the tools lead into the paid packages, without pressure.
- Closing call to action band and footer. Add the `ItemList` JSON-LD.

### What You Need to Provide
- Hero: `need-hero-handover-box`. Headline sets a calm tone: what to hand over, in what order.
- Packages as three columns: Small Diagnose, Medium Operate Access, Large Operate All. Each lists exactly what the client provides, in plain English, as a checklist.
- Section **We collect the minimum, and we delete it** with `need-data-minimisation` and the `need-secure-intake-loop` video. State retention in days once the owner supplies the number. Until then use `TODO(owner)`.
- Plain-English glossary: ITGC, SoD, IPE, PBC, JML in a `<dl>`. Image: `need-glossary-constellation`.
- POPIA note: personal information handling, the Information Officer, how to ask for deletion.
- Closing call to action band and footer.

---

End of prompt. Begin with a plan for the shared system (tokens, header, footer, closing band, buttons, cards, table), then build it, then do the pages in the order above.
