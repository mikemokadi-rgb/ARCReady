# ARCReady web asset pack: asset map

Every file in the pack, where it belongs, its size and its alt text. Paths are relative to the pack root. Each image ships as WebP (use first) and PNG (fallback).

Rules that apply to everything below:
- Heroes are 1920x1080 with a 1080x1350 mobile crop. Section images are 1600x900.
- Alt text is written for the page copy that sits beside the image. Adjust it if the copy changes. Decorative files use `alt=""`.
- No file contains baked-in text, logos or emoji. All corners are square.
- Photographic images are AI generated at 1280x720 and upscaled with light sharpening and grain. Do not enlarge them past their stated size.


## Home

### Images

| Section | File (WebP / PNG) | Size | Role | Alt text |
|---|---|---|---|---|
| Home hero, right or background visual | `home/home-hero-pipeline-1920x1080.webp`<br>`home/home-hero-pipeline-1920x1080.png` | 1920x1080 | hero | Seven connected steps from your systems to your auditor, with a gold checkpoint where a named owner signs off. |
| Home hero, mobile crop | `home/home-hero-pipeline-1080x1350.webp`<br>`home/home-hero-pipeline-1080x1350.png` | 1080x1350 | hero-mobile | Seven connected steps from your systems to your auditor, with a gold checkpoint where a named owner signs off. |
| Home, "Built by an IT auditor" or three-step section | `home/home-owner-review-1600x900.webp`<br>`home/home-owner-review-1600x900.png` | 1600x900 | section | A control owner in a navy blazer reviews a clear dashboard at her desk in a Johannesburg office. |
| Home, "Certified. Not operated." section | `home/home-signoff-seal-1600x900.webp`<br>`home/home-signoff-seal-1600x900.png` | 1600x900 | section | A gold sign-off seal with a check mark resting on dark navy paper. |
| Home, step three (evidence pack) or closing section | `home/home-evidence-pack-1600x900.webp`<br>`home/home-evidence-pack-1600x900.png` | 1600x900 | section | An evidence folder with loose sheets, a gold sign-off seal and a checklist with five of six items done. |

### Video loops (muted, seamless)

| File (MP4 H.264 / WebM VP9) | Size and length | Poster | Where to use | What it shows | Alt |
|---|---|---|---|---|---|
| `home/home-hero-pipeline-flow-loop.mp4` (1160 KB)<br>`home/home-hero-pipeline-flow-loop.webm` (666 KB) | 1920x1080, 8 s, 24 fps | `home/home-hero-pipeline-flow-loop-poster-1920x1080.jpg` | Home hero. Also reusable in How We Work under "One review cycle". | Data packets move through the seven steps and pause at the gold owner sign-off checkpoint, then continue to the evidence pack and auditor. | Decorative. Use aria-hidden="true". Meaning is carried by the text beside it. |
| `home/home-hero-pipeline-flow-loop-portrait-1080x1350.mp4` (820 KB)<br>`home/home-hero-pipeline-flow-loop-portrait-1080x1350.webm` (540 KB) | 1080x1350, 8 s, 24 fps | `home/home-hero-pipeline-flow-loop-portrait-poster-1080x1350.jpg` | Home hero on screens 700px wide or narrower (vertical layout of the same loop). | Same loop as above, laid out top to bottom for phones. | Decorative. Use aria-hidden="true". |

## Services and Pricing

### Images

| Section | File (WebP / PNG) | Size | Role | Alt text |
|---|---|---|---|---|
| Services and Pricing hero | `services-pricing/services-hero-tiers-1920x1080.webp`<br>`services-pricing/services-hero-tiers-1920x1080.png` | 1920x1080 | hero | Three navy glass blocks of rising height with gold edges, one for each ARCReady package. |
| Services and Pricing hero, mobile crop | `services-pricing/services-hero-tiers-1080x1350.webp`<br>`services-pricing/services-hero-tiers-1080x1350.png` | 1080x1350 | hero-mobile | Three navy glass blocks of rising height with gold edges, one for each ARCReady package. |
| Services, Operate Access card or comparison table intro | `services-pricing/services-access-review-matrix-1600x900.webp`<br>`services-pricing/services-access-review-matrix-1600x900.png` | 1600x900 | section | An access review table with a gold scan line. Most rows pass and two are flagged in gold for an owner to decide. |
| Services, "We start operating the review in weeks" band | `services-pricing/services-reviewer-laptop-1600x900.webp`<br>`services-pricing/services-reviewer-laptop-1600x900.png` | 1600x900 | section | A reviewer at a desk checks a table on a laptop, with a few rows highlighted in gold. |

### Video loops (muted, seamless)

| File (MP4 H.264 / WebM VP9) | Size and length | Poster | Where to use | What it shows | Alt |
|---|---|---|---|---|---|
| `services-pricing/services-review-matrix-loop.mp4` (245 KB)<br>`services-pricing/services-review-matrix-loop.webm` (230 KB) | 1920x1080, 8 s, 24 fps | `services-pricing/services-review-matrix-loop-poster-1920x1080.jpg` | Services and Pricing, beside the Operate Access card. Also usable on Agents and Security under "User Access Review". | A gold scan line moves down an access review table. Rows tick, three rows flag in gold and appear as owner cards at the right. | Decorative. Use aria-hidden="true". |

## How We Work

### Images

| Section | File (WebP / PNG) | Size | Role | Alt text |
|---|---|---|---|---|
| How We Work hero | `how-we-work/how-hero-team-review-1920x1080.webp`<br>`how-we-work/how-hero-team-review-1920x1080.png` | 1920x1080 | hero | Two colleagues review printed schedules together at a long table with the Johannesburg skyline behind them. |
| How We Work hero, mobile crop | `how-we-work/how-hero-team-review-1080x1350.webp`<br>`how-we-work/how-hero-team-review-1080x1350.png` | 1080x1350 | hero-mobile | Two colleagues review printed schedules together at a long table with the Johannesburg skyline behind them. |
| How We Work, "One review cycle" section | `how-we-work/how-review-cycle-1600x900.webp`<br>`how-we-work/how-review-cycle-1600x900.png` | 1600x900 | section | A ring of seven steps in one review cycle, with the owner sign-off step highlighted in gold and a gold seal at the centre. |
| How We Work, three delivery models | `how-we-work/how-delivery-models-1600x900.webp`<br>`how-we-work/how-delivery-models-1600x900.png` | 1600x900 | section | Three delivery models side by side. In each one the named owner stays inside the client boundary while the pipeline runs with ARCReady or with the client. |
| How We Work, evidence pack and auditor step | `how-we-work/how-evidence-pack-1600x900.webp`<br>`how-we-work/how-evidence-pack-1600x900.png` | 1600x900 | section | A closed navy leather folder with a small gold check-mark seal on its flap, resting on a dark desk beside two blank cards. |

## Agents and Security

### Images

| Section | File (WebP / PNG) | Size | Role | Alt text |
|---|---|---|---|---|
| Agents and Security hero | `agents-security/agents-hero-corridor-1920x1080.webp`<br>`agents-security/agents-hero-corridor-1920x1080.png` | 1920x1080 | hero | A dark navy corridor of glass planes with thin gold lines and small gold lights moving along a fixed path. |
| Agents and Security hero, mobile crop | `agents-security/agents-hero-corridor-1080x1350.webp`<br>`agents-security/agents-hero-corridor-1080x1350.png` | 1080x1350 | hero-mobile | A dark navy corridor of glass planes with thin gold lines and small gold lights moving along a fixed path. |
| Agents and Security, agent list section | `agents-security/agents-status-board-1600x900.webp`<br>`agents-security/agents-status-board-1600x900.png` | 1600x900 | section | Four agent rows showing progress through seven steps, with one row waiting for its owner, next to a small owner dashboard. |
| Agents and Security, data commitments section | `agents-security/agents-secure-intake-1600x900.webp`<br>`agents-security/agents-secure-intake-1600x900.png` | 1600x900 | section | Documents pass one at a time through a narrow gold gate with a lock bar, while a stream of gold points waits outside. |
| Agents and Security, control decision gates | `agents-security/agents-decision-gates-1600x900.webp`<br>`agents-security/agents-decision-gates-1600x900.png` | 1600x900 | section | Three gold control gates in a row. Work waits at each gate until a named person approves it. |

### Video loops (muted, seamless)

| File (MP4 H.264 / WebM VP9) | Size and length | Poster | Where to use | What it shows | Alt |
|---|---|---|---|---|---|
| `agents-security/agents-status-loop.mp4` (204 KB)<br>`agents-security/agents-status-loop.webm` (139 KB) | 1920x1080, 8 s, 24 fps | `agents-security/agents-status-loop-poster-1920x1080.jpg` | Agents and Security, agent list section. | Four agents progress through seven steps. Some wait for an owner, some complete, and a small owner dashboard updates. | Decorative. Use aria-hidden="true". |

## Free Tools

### Images

| Section | File (WebP / PNG) | Size | Role | Alt text |
|---|---|---|---|---|
| Free Tools hero | `free-tools/tools-hero-toolkit-1920x1080.webp`<br>`free-tools/tools-hero-toolkit-1920x1080.png` | 1920x1080 | hero | A navy notebook, gold pen, magnifying glass, index cards and a blank planner card laid out on a dark navy desk. |
| Free Tools hero, mobile crop | `free-tools/tools-hero-toolkit-1080x1350.webp`<br>`free-tools/tools-hero-toolkit-1080x1350.png` | 1080x1350 | hero-mobile | A navy notebook, gold pen, magnifying glass, index cards and a blank planner card laid out on a dark navy desk. |
| Free Tools, above or beside the tool list | `free-tools/tools-grid-1600x900.webp`<br>`free-tools/tools-grid-1600x900.png` | 1600x900 | section | Eight tool tiles in two rows, each with a simple line icon. The ITGC Health Check tile is outlined in gold. |
| Free Tools, framework cross-reference section | `free-tools/tools-framework-crossref-1600x900.webp`<br>`free-tools/tools-framework-crossref-1600x900.png` | 1600x900 | section | Eight tool boxes on the left linked by thin lines to five framework boxes on the right. |

## What You Need to Provide

### Images

| Section | File (WebP / PNG) | Size | Role | Alt text |
|---|---|---|---|---|
| What You Need to Provide hero | `what-you-need/need-hero-handover-box-1920x1080.webp`<br>`what-you-need/need-hero-handover-box-1920x1080.png` | 1920x1080 | hero | An open navy archive box with a brass latch, a few blank sheets and a small brass key on a dark walnut table. |
| What You Need to Provide hero, mobile crop | `what-you-need/need-hero-handover-box-1080x1350.webp`<br>`what-you-need/need-hero-handover-box-1080x1350.png` | 1080x1350 | hero-mobile | An open navy archive box with a brass latch, a few blank sheets and a small brass key on a dark walnut table. |
| What You Need, "We collect the minimum, and we delete it" section | `what-you-need/need-data-minimisation-1600x900.webp`<br>`what-you-need/need-data-minimisation-1600x900.png` | 1600x900 | section | A large cloud of data squeezes through a gold gate. A few items pass through and later fade away. |
| What You Need, plain-English glossary section | `what-you-need/need-glossary-constellation-1600x900.webp`<br>`what-you-need/need-glossary-constellation-1600x900.png` | 1600x900 | section | Five linked boxes with one gold box at the centre, standing for the plain-English glossary terms. |

### Video loops (muted, seamless)

| File (MP4 H.264 / WebM VP9) | Size and length | Poster | Where to use | What it shows | Alt |
|---|---|---|---|---|---|
| `what-you-need/need-secure-intake-loop.mp4` (1117 KB)<br>`what-you-need/need-secure-intake-loop.webm` (508 KB) | 1920x1080, 8 s, 24 fps | `what-you-need/need-secure-intake-loop-poster-1920x1080.jpg` | What You Need to Provide, "We collect the minimum, and we delete it" section. | A cloud of data squares approaches a gold gate. Some dissolve at the gate. The rest pass as sealed items in tidy lanes. | Decorative. Use aria-hidden="true". |

## Shared (all pages)

### Images

| Section | File (WebP / PNG) | Size | Role | Alt text |
|---|---|---|---|---|
| Open Graph and Twitter card image (all pages) | `shared/shared-og-image-1200x630.webp`<br>`shared/shared-og-image-1200x630.png` | 1200x630 | og | Seven connected review steps with a gold checkpoint, used as the social sharing image. |
| Closing call to action band background (decorative, use alt="") | `shared/shared-cta-band-bg-1920x480.webp`<br>`shared/shared-cta-band-bg-1920x480.png` | 1920x480 | band | (empty, decorative) |
| Decorative section background (use alt="") | `shared/shared-ambient-grid-1920x1080.webp`<br>`shared/shared-ambient-grid-1920x1080.png` | 1920x1080 | band | (empty, decorative) |
| Tileable faint grid texture over navy bands (decorative, use alt="") | `shared/shared-grid-texture-480x480.webp`<br>`shared/shared-grid-texture-480x480.png` | 480x480 | texture | (empty, decorative) |

### Video loops (muted, seamless)

| File (MP4 H.264 / WebM VP9) | Size and length | Poster | Where to use | What it shows | Alt |
|---|---|---|---|---|---|
| `shared/shared-ambient-grid-loop.mp4` (2707 KB)<br>`shared/shared-ambient-grid-loop.webm` (1334 KB) | 1920x1080, 10 s, 24 fps | `shared/shared-ambient-grid-loop-poster-1920x1080.jpg` | Closing call to action band on every page, and quiet hero background on Free Tools. | A slow navy grid drifts one cell while a soft gold light travels across it. | Decorative. Use aria-hidden="true". |

## Vector and snippet files

| File | Use |
|---|---|
| `shared/shared-gold-seal.svg` | Gold sign-off seal. Use beside "Your owner signs off", in the footer or as a small trust mark. Has a `<title>`. |
| `shared/shared-pipeline-divider.svg` | Thin seven-step divider with a gold checkpoint. Use between sections. Has a `<title>`. |
| `snippets/pipeline-animated.html` | Pure CSS animated seven-step pipeline, vertical on phones, horizontal from 900px. Copy the style block and the section. |
| `snippets/agent-status.html` | Pure CSS agent status list. Text carries the meaning, motion is decoration. |
| `snippets/hero-video-pattern.html` | Hero with poster, lazy video, pause button, reduced-motion and save-data handling. |

All three snippets respect `prefers-reduced-motion` and show a finished static state when motion is reduced.


## Quick placement table

| Page | Hero image | Hero or section loop | Section images |
|---|---|---|---|
| Home | `home-hero-pipeline` | `home-hero-pipeline-flow-loop` | `home-owner-review`, `home-signoff-seal`, `home-evidence-pack` |
| Services and Pricing | `services-hero-tiers` | `services-review-matrix-loop` | `services-access-review-matrix`, `services-reviewer-laptop` |
| How We Work | `how-hero-team-review` | `home-hero-pipeline-flow-loop` (reuse) | `how-review-cycle`, `how-delivery-models`, `how-evidence-pack` |
| Agents and Security | `agents-hero-corridor` | `agents-status-loop` | `agents-status-board`, `agents-secure-intake`, `agents-decision-gates` |
| Free Tools | `tools-hero-toolkit` | `shared-ambient-grid-loop` | `tools-grid`, `tools-framework-crossref` |
| What You Need to Provide | `need-hero-handover-box` | `need-secure-intake-loop` | `need-data-minimisation`, `need-glossary-constellation` |
