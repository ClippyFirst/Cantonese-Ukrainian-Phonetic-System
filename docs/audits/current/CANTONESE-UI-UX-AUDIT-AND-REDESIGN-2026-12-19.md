# Cantonese UI/UX audit and redesign — 2026-12-19

**Scope:** public Cantonese converter (`index.html`, compatibility route `cantonese.html`), shared Cantonese styles, conversion interaction, and the methodology page's shared visual language.

**Baseline:** `main` at `7bda343dbacdb6673af4c0aa5ba6c521dd4c8465`.

## Audit method and evidence boundary

**Design references reviewed:** [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Impeccable](https://github.com/pbakaus/impeccable), [Emilkowalski skills](https://github.com/emilkowalski/skills), [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills), and [Addy Osmani Agent Skills](https://github.com/addyosmani/agent-skills).

- Inspected the production HTML, the three linked stylesheets, the converter UI module, the existing design-system specification, and the Playwright browser/accessibility/visual-evidence suites.
- Retrieved the currently published site and confirmed its content and page structure. The current live screenshot was requested, but the captured image was not available for direct pixel inspection in this environment; therefore this audit does not claim screenshot-based visual findings.
- Reviewed the supplied UI/UX skill references: UI UX Pro Max, Impeccable, Emilkowalski's skills, Vercel Agent Skills and Addy Osmani's Agent Skills. Applied their general emphasis on coherent design systems, hierarchy, restrained interaction, accessibility and verification rather than copying a preset theme.
- The redesign is built from local HTML/CSS/SVG. No remote image or font dependency is introduced.
- Candidate screenshot artifact `17310351712` from Quality CI was downloaded and inspected at 320, 390, 430 and 1280 px; methodology screenshots at 320 and 1280 px were also inspected. The CI suite additionally captures the 360 px view.

## Findings

| ID | Finding | Impact | Status |
|---|---|---|---|
| UI-01 | The active pages loaded three overlapping stylesheets with a long history of appended overrides. | Hard to reason about component ownership and visual consistency. | PARTIAL — scoped Cantonese identity layer replaces the old Cantonese page styling; legacy shared sheets remain for shared layout compatibility. |
| UI-02 | The visual identity was generic editorial red/grey and did not communicate Hong Kong Cantonese beyond one isolated `粵` mark. | Weak cultural/product recognition. | DONE — restrained harbour illustration, Traditional Chinese glyph, jade/vermilion/paper palette and Hong Kong-specific copy. |
| UI-03 | The hero, input, controls and result layers had insufficient hierarchy; A/B and 01/02/03 labels competed with content. | The main task was less immediately obvious. | DONE — one concise hero, input work surface, ordered three-stage output and compact support detail. |
| UI-04 | Engine limitations and licensing caveats were a large always-visible block. | Research disclaimers competed with the converter task. | DONE — moved into a progressive-disclosure details element without removing the information. |
| UI-05 | The issue panel was visible even when no issue rows existed. | Empty warning container added visual noise. | DONE — hidden when the engine returns no issues. |
| UI-06 | Input changes immediately re-ran conversion while a separate Convert button was also present. | Duplicate interaction model and potentially repeated work on each keystroke. | DONE — editing invalidates stale output; explicit conversion generates a fresh result. |
| UI-07 | Methodology and converter share a hero selector but only the converter has a hero illustration. | A shared two-column grid could leave an empty track on methodology. | DONE — grid is enabled only when the harbour art is present. |
| UI-08 | Existing browser tests encoded old copy, colors and auto-conversion behavior. | Redesign would otherwise break the suite or leave stale visual assertions. | DONE — browser expectations updated for explicit conversion and new design tokens. |

## Design decisions

- **Cultural association:** original, lightweight harbour skyline/ferry vector; the glyph `粵` is retained as a meaningful language marker. This is a contemporary Hong Kong reference, not a claim to represent all Cantonese-speaking communities.
- **Palette:** warm mineral paper, dark ink, jade as the primary identity/action color, restrained vermilion as a secondary accent, and muted gold for small highlights. Core text/action color pairs are covered by WCAG AA contrast checks in the browser suite.
- **Typography:** editorial serif for the main title, system sans-serif for controls and body copy, system CJK fallbacks, no remote fonts.
- **Information architecture:** input → Jyutping → IPA → Ukrainian proposal. Output cards retain individual copy actions. Token/source-span diagnostics remain available in a disclosure panel.
- **Progressive disclosure:** detailed technical limitations and source/license notes are retained but collapsed by default.
- **Motion:** result reveal respects `prefers-reduced-motion`.
- **Responsive behavior:** layout is designed to wrap from desktop to 320px mobile; the token table is contained in its own horizontal scroller rather than creating page-wide overflow.

## Implementation completed on the redesign branch

- Replaced the Cantonese-specific stylesheet with a focused Hong Kong visual identity layer.
- Reworked both the root page and compatibility route with the same semantic structure and local harbour SVG.
- Updated conversion UI behavior so stale output is hidden while editing and the explicit action performs conversion.
- Hid the empty issue panel and added a completion status.
- Updated browser tests for labels, explicit conversion, new palette, new hero and responsive checks.
- Updated the canonical design-system specification.

## Verification ledger

| Check | Status | Evidence |
|---|---|---|
| Static source inspection | DONE | HTML, CSS, JS, design-system and current browser specs inspected. |
| WCAG AA color-pair calculations | DONE | In-browser test asserts contrast ratios for primary/secondary text, accent and action pairs; values were independently calculated during implementation. |
| Browser conversion and keyboard tests | DONE_VERIFIED | Exact PR head Quality CI run `50489222320`; browser regression step completed successfully. |
| Mobile overflow and 200% text zoom | DONE_VERIFIED | Exact PR head Quality CI run `50489222320`; converter overflow checks at 320/360/390/430/1280 and 200% text resize passed. The methodology route was checked for overflow at 320px and visually reviewed at all five widths; 200% zoom was not separately automated there. |
| Visual screenshot review (320/360/390/430/1280) | DONE_VERIFIED | Artifact `17310351712` from exact-head Quality CI; converter and methodology screenshots generated and manually inspected at 320/360/390/430/1280px. |
| Production deployment and live content verification | DONE_VERIFIED | PR #11 merge commit `722b3a40cb2ff5c1cdb56449ce46679063924df0`; GitHub Pages build/deploy run `50489456320` succeeded; live page returned the new heading, SVG harbour illustration and converter structure. |

## Known limits

- This is a visual and interaction redesign, not a linguistic validation of Jyutping, IPA or Ukrainian output.
- The live screenshot of the current site was not available for direct pixel inspection; current-state findings above are grounded in source inspection and live DOM/content retrieval.
- Browser-generated screenshots from the candidate branch and manual inspection of the final rendered desktop/mobile pages remain required before calling visual QA complete.
- The broader repository remains a research prototype with its existing linguistic/data acceptance blockers; this redesign does not change that status.

## Next acceptance

1. PR #11 is merged; Pages build/deploy succeeded and live page content is verified.
2. Candidate screenshots at 320/390/430/1280 px and methodology at 320/1280 px were manually inspected. A pixel-level screenshot of the live URL remains unverified because the live capture image could not be downloaded from the capture provider; the deployed HTML/content and CI screenshots are consistent.


## Anti-AI-slop refinement follow-up — 2026-12-19

**Status: DONE_VERIFIED for the visual refinement scope.**

- Added the project-specific `.agents/skills/anti-ai-slop/SKILL.md`; upstream skill projects are linked as references in `docs/THIRD_PARTY_SKILLS.md`. No unlicensed upstream skill text was copied. Vercel Agent Skills was not vendored because the inspected repository exposed no explicit license/SPDX identifier.
- Removed the large harbour hero illustration and redundant numbered ornaments from converter routes and methodology headings. Kept the semantically meaningful 粵 brand mark, Traditional Chinese sample, jade/vermilion identity and all linguistic labels.
- Replaced the stacked pastel result-card treatment with one neutral work surface and typographic hierarchy; removed pill navigation, ambient shadows and decorative backgrounds. Controls remain touch-friendly and keyboard-focusable.
- Added Playwright assertions for the restrained workbench treatment and narrow-screen footer/character-count behavior.
- Exact-head Quality CI run `50492517412` passed all 5 jobs on `7bc41e0c796fe9f49bf9963a162d131f6c8973ca`; browser regression and screenshot generation passed. Visual artifact `17311911249` contains converter empty/results and methodology captures at 320, 360, 390, 430 and 1280 px. Captures at 320 px and desktop were inspected; the orphan footer separator and wrapped character count were corrected and verified in the final artifact.
- Phonetic engine, IPA adapter, datasets and conversion logic were not changed.

### Remaining visual QA limits

Physical-device testing and manual NVDA/VoiceOver/TalkBack sessions were not performed. Automated browser checks do not establish full assistive-technology conformance. The redesign is visually and CI verified, with those manual checks remaining optional follow-up.


## Final deployment closeout — 2026-12-19

- PR #13 merged by squash; final UI refinement commit on main: `c582c3fd44947560516fe148dd242790c2aa87dd`.
- Final main Quality CI run `50493014546`: success, all 5 jobs (verify plus Python 3.10–3.13); browser regression and visual screenshot artifact generation passed.
- GitHub Pages deployment run `50493014525`: success on the final main commit.
- Research benchmark runner `50493014556`: success.
- Live converter was fetched after deployment: HTTP 200; the deployed DOM contains the reduced hero structure, preserved input/result pipeline and methodology links.
- Screenshot evidence artifact `17311911249` was inspected from the exact PR head, including mobile 320px converter empty/results and methodology, plus desktop results. Live Firecrawl screenshot URL was returned but not independently downloaded; live HTTP/DOM and exact-head CI screenshots are the evidence boundary.
- No open pull requests remained at closeout.


## Public content and editorial refinement — 2026-12-19

**Status: implementation present; CI verification pending.**

- Added `.agents/skills/cantonese-content/SKILL.md` as a project-authored guide for Ukrainian microcopy, terminology consistency and evidence-gated linguistic claims. It is listed in `docs/THIRD_PARTY_SKILLS.md`; no third-party skill files or runtime dependencies were copied.
- Rewrote the homepage introduction and result labels to state the input and the three outputs directly. Removed promotional filler and replaced the internal-facing term “практична пропозиція” with “експериментальний запис” / “українська практична транскрипція”.
- Rewrote the public methodology page around four reader questions: which variety is supported, what each processing stage does, what the output means, and what it cannot establish. Expanded IPA and tone-sandhi terminology in Ukrainian and replaced unexplained “IPA gold” with “еталонний корпус із незалежно перевіреними транскрипціями”.
- Updated README descriptions to consistently call the Ukrainian output experimental practical transcription; retained technical statuses and research blockers.
- Added `tests/cantonese-content.test.mjs` to guard public terminology and evidence-safe wording; updated the methodology page contract test.
- No phonetic engine, IPA adapter, mappings, datasets or conversion behavior changed.
- Verification status is pending until exact-branch Quality CI and browser tests complete. Do not infer content correctness from the presence of these tests alone.


## Editorial/content closeout — 2026-12-19

**Status: DONE_VERIFIED for the scoped public-copy refinement.**

- PR #15 adds the project-authored `.agents/skills/cantonese-content/SKILL.md` and registers it in `docs/THIRD_PARTY_SKILLS.md`. The skill is original project guidance; no third-party skill source text or runtime dependency was copied.
- Updated both public converter entry points (`index.html` and `cantonese.html`) to use the same Ukrainian copy and interaction labels.
- Rewrote the public methodology page to explain the Hong Kong variety, Jyutping, broad IPA and Ukrainian practical transcription without unexplained “final” jargon or promotional filler.
- Clarified that the Ukrainian output is experimental; the source reading selection lacks independent reference adjudication; word segmentation and phrase-level tone sandhi are not modelled; IPA lacks independent expert-checked reference records; Ukrainian orthography still needs specialist and reader evaluation.
- Updated README terminology and third-party skill register. Added content/terminology regression tests and synchronized browser expectations with the revised copy.
- Exact PR head `b10b8fdf4788ea26671232e8e23887f891ff9926`: Quality CI run `50510004705` succeeded (5/5 jobs); JavaScript tests 70/70, targeted suites 7/7 and 8/8, browser regression 35/35, Python 3.10–3.13 matrix all successful.
- Visual artifact `17318273264` was manually inspected at 320, 360, 390, 430 and 1280 px. No horizontal overflow or copy collisions were observed in the reviewed captures.
- No phonetic engine, Jyutping data, IPA mappings, Ukrainian adapter logic or runtime conversion behavior changed.
- Remaining out-of-scope research gates remain: independent linguistic IPA/reference corpus, expert validation and native-reader usability assessment. These are not resolved by editorial copy changes.


## Final main-branch and deployment verification — 2026-12-19

- PR #15 was squash-merged. Resulting implementation merge commit on `main`: `32d81c98476419b86c30a97e43632faaf6b9e4c7`.
- Final-main Quality CI run `50510415839`: success, all 5 jobs. JavaScript tests 70/70; targeted test suites 7/7 and 8/8; browser regression 35/35; Python 3.10–3.13 matrix passed.
- GitHub Pages deployment run `50510415832`: success on the final-main commit.
- Research benchmark runner `50510415847`: success.
- Live verification after deployment: converter and methodology URLs both returned HTTP 200 and exposed the updated Ukrainian copy, headings and terminology.
- Final-main screenshot artifact: `17319020887`; the corresponding PR-head visual artifact was manually inspected at 320/360/390/430/1280 px.
- No open pull requests remained after PR #15 merge at this verification point.
