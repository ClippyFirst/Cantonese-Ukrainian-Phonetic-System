# Cantonese for Ukrainians — design system

**Active scope:** the public product is a Hong Kong Cantonese → Jyutping → IPA → Ukrainian transcription workbench. Mandarin/Pinyin visual conventions and the inherited three-system comparison are outside this design system.

## Product character

The interface is an editorial linguistic workbench: culturally grounded in contemporary Hong Kong, calm, precise and legible. It should feel like a thoughtful tool for language exploration, not a generic AI dashboard or a tourism landing page.

### Principles

- **Cantonese first:** name Hong Kong Cantonese, Jyutping and IPA explicitly in titles, navigation, labels and help.
- **Cultural specificity without cliché:** use restrained references to Victoria Harbour, Hong Kong's dense waterfront skyline, ferry/transport wayfinding and Traditional Chinese typography. Avoid stock dragons, pandas, lanterns, generic red-gold gradients and decorative Chinese characters without semantic purpose.
- **Phonetic traceability:** keep Jyutping, IPA and Ukrainian proposal visually distinct and in pipeline order.
- **Uncertainty visible:** unresolved characters, candidate readings and REVIEW_REQUIRED mappings must never be silently hidden or guessed.
- **Function first:** one obvious input action, a compact example/clear pair, and copy controls attached to each output.
- **Progressive disclosure:** keep detailed source-span tables, engine metadata and licensing/methodology caveats available without letting them dominate the primary workflow.
- **Local by default:** the browser converts text locally and does not send source input to a server.

## Color tokens

| Role | Value | Purpose |
|---|---|---|
| Paper | `#f2f0e8` | warm mineral/paper page background |
| Surface | `#fffefa` | main work surfaces |
| Soft surface | `#f7f7f0` | input and neutral result surfaces |
| Ink | `#172d2a` | primary text |
| Muted | `#5d706b` | secondary text |
| Line | `#d9ded4` | separators |
| Strong line | `#a9b8ad` | form borders |
| Jade | `#176454` | primary action and Cantonese identity |
| Jade dark | `#10483f` | high-emphasis text/action hover |
| Jade soft | `#e8f0e9` | selected and supporting surfaces |
| Vermilion | `#b94735` | restrained Hong Kong sign/wayfinding accent |
| Gold | `#c59b57` | small secondary highlights |
| Warning | `#725d22` | unresolved or review-required status |
| Warning surface | `#fbf6e9` | non-destructive warning background |

The palette is a project identity decision, not a claim that these colors are a canonical or exclusive representation of Hong Kong. Color is never the only carrier of status. Maintain WCAG AA contrast for normal text and controls.

## Typography and script support

- Interface copy: system sans-serif stack; no remote font dependency.
- Hero display: a restrained editorial serif paired with the system sans-serif UI.
- Cantonese Han text: robust Traditional Chinese fallback.
- Jyutping: Latin letters and numeric tone digits must remain distinguishable.
- IPA: use a font fallback with IPA Extensions and combining-diacritic coverage.
- Ukrainian output: Cyrillic fallback with clear distinction of apostrophes and combining marks.
- Use line wrapping for long unbroken phonetic output; do not truncate source or result text.

## Output hierarchy

1. **LSHK Jyutping** — Cantonese romanization and engine candidates.
2. **IPA** — inspectable broad phonetic intermediate with segmental form and lexical tone.
3. **Українська практична транскрипція** — experimental IPA-keyed practical rendering with its uncertainty status.

Do not style these as competing transcription systems or designate an unvalidated winner. Keep source spans, token rows and limitations available as supporting detail.

## Layout and responsive behavior

- Keep a clear page title and one main landmark.
- The hero may use one original inline vector illustration referencing the Hong Kong harbour; it must remain lightweight, accessible and independent of external image hosts.
- Keep input and action controls together in one work surface.
- Present the three output layers as ordered cards with consistent copy affordances.
- Keep token-level source-span tables inside an explicitly scrollable container; do not force page-wide overflow.
- At 320–430 px, navigation and controls wrap without horizontal overflow.
- Keep long IPA and Cyrillic outputs readable with natural wrapping.
- Keep the methodology page editorial and single-column; the converter's harbour illustration belongs only to the product landing hero.

## Interaction and accessibility

- Conversion is explicit: editing input invalidates/hides stale output; the user activates **Перетворити текст** to generate a fresh result.
- Example loads and converts a representative Cantonese sample; clear resets input and output.
- Conversion announces its result in a polite live region.
- Copy controls remain adjacent to the text they copy.
- Respect `prefers-reduced-motion` when revealing results.
- Semantic labels for input and buttons; visible keyboard focus.
- No dangling `aria-describedby` / `aria-labelledby` references.
- 200% text zoom without loss of content or page-wide horizontal scrolling.

## Production boundary

The production Vite build contains only `index.html`, `cantonese.html` and `cantonese-methodology.html`. The legacy Mandarin pages and Pinyin packages are excluded from the public bundle. The release checker verifies this boundary.


## Anti-slop refinement — 2026-12-19

The public interface is an **Operate** surface: a linguistic workbench, not a campaign landing page. Visual emphasis must follow the conversion task.

- Prefer editorial hierarchy, alignment and thin rules over hero illustration, floating cards, badge clusters, gradients, decorative grids or ambient shadows.
- Keep Hong Kong identity in the meaningful 粵 mark, Traditional Chinese sample text, language labels and restrained jade/vermilion accents.
- Use one neutral result surface. Jyutping, IPA and Ukrainian are distinguished by labels and sequence, not competing pastel panels.
- Use compact rectangular controls. Avoid pill styling unless the control is genuinely a toggle.
- Every ornament must identify a concept, aid navigation or improve comprehension; otherwise remove it.
- No arbitrary animations, gradients, glass effects, emoji iconography, decorative metrics or generic AI-dashboard patterns.
- Keep the conversion pipeline, copy actions, disclosures, accessibility and responsive behavior unchanged.
