# Cantonese for Ukrainians — design system

**Active scope:** the public product is a Hong Kong Cantonese → Jyutping → IPA → Ukrainian transcription interface. Mandarin/Pinyin visual conventions and the inherited three-system comparison are not part of this design system.

## Product character

The interface is a compact linguistic workbench: editorial, precise, calm and legible. The Cantonese text input and three-stage output are the center of the page, not a marketing landing page.

### Principles

- **Cantonese first:** name Hong Kong Cantonese, Jyutping and IPA explicitly in the title, navigation, labels and help.
- **Phonetic traceability:** keep Jyutping, IPA and Ukrainian proposal visually distinct and in pipeline order.
- **Uncertainty visible:** unresolved characters, candidate readings and REVIEW_REQUIRED mappings must never be silently hidden or guessed.
- **No false linguistic controls:** do not show Pinyin, Simplified/Traditional Mandarin mode selectors, Mandarin speech voices or the inherited three-system output selector.
- **Function first:** input, example, convert, copy and clear controls remain discoverable and keyboard-operable.
- **Evidence over decoration:** tone, source-span and issue metadata are readable without being mistaken for validated lexical segmentation or accuracy.
- **Local by default:** the browser converts text locally and does not send source input to a server.

## Color tokens

| Role | Value | Purpose |
|---|---|---|
| Paper | `#f3f2ee` | page background |
| Surface | `#ffffff` | main work surfaces |
| Soft surface | `#faf9f6` | input and neutral result surfaces |
| Ink | `#151719` | primary text |
| Muted | `#5f656b` | secondary text |
| Line | `#d8d9d8` | separators |
| Strong line | `#aeb3b7` | form borders |
| Accent | `#b4232f` | primary actions and focus-adjacent accents |
| Accent dark | `#8f1722` | action hover |
| Accent soft | `#fff0f0` | selected/action surface |
| Warning | `#725d22` | unresolved or review-required status |
| Warning surface | `#faf5e6` | non-destructive warning background |

Color is never the only carrier of status: pair warning and issue states with labels and explanatory text. Maintain WCAG AA contrast for normal text and controls.

## Typography and script support

- Interface copy: system sans-serif stack; no remote font dependency.
- Cantonese Han text: robust CJK fallback.
- Jyutping: Latin letters and numeric tone digits must remain distinguishable.
- IPA: use a font fallback with full IPA Extensions and combining diacritics coverage.
- Ukrainian output: Cyrillic fallback with clear distinction of apostrophes and combining marks.
- Use line wrapping and `overflow-wrap:anywhere` for long unbroken phonetic output; do not truncate source or result text.

## Output hierarchy

1. **Jyutping** — Cantonese romanization and engine candidates.
2. **IPA** — inspectable broad phonetic intermediate with segmental form and lexical tone.
3. **Українська пропозиція** — one experimental IPA-keyed practical rendering, with its uncertainty status.

Do not style these as competing transcription systems or designate an unvalidated winner. Keep source spans, token rows and limitations available as supporting detail.

## Layout and responsive behavior

- Keep a clear page title and a single main landmark.
- Use a flexible header/navigation that wraps at tablet widths and large text zoom.
- At 320–430 px, controls wrap without horizontal page overflow.
- Keep long IPA and Cyrillic outputs readable with natural wrapping.
- Put token-level source-span tables inside an explicitly scrollable table container; do not force page-wide overflow.
- Maintain visible keyboard focus and reduced-motion support.

## Accessibility

- Semantic labels for input and buttons.
- One descriptive navigation landmark and one main landmark.
- Live announcements for conversion results and copy feedback.
- No dangling `aria-describedby` / `aria-labelledby` references.
- Full keyboard access to input, example, convert, copy and clear.
- 200% text zoom without loss of content or horizontal page scrolling.

## Production boundary

The production Vite build contains only `index.html`, `cantonese.html` and `cantonese-methodology.html`. The legacy Mandarin pages and Pinyin packages are excluded from the public bundle. The release checker verifies this boundary.

Historical Mandarin design research remains archived in the dated redesign brief; it does not override this Cantonese product contract.


## Cantonese identity layer — 2026-12-19

The product now uses a distinct **Hong Kong urban editorial / linguistic field notebook** direction layered on top of the semantic tokens above. The original red/grey base palette remains available for shared methodology-page compatibility; the converter adds:

| Role | Value | Use |
|---|---|---|
| Jade | `#155f55` | Cantonese identity, secondary actions and navigation state |
| Deep jade | `#103d38` | Primary conversion action and dark graphic surface |
| Jade soft | `#e8f0eb` | Quiet selected/navigation surfaces |
| Cinnabar | `#b4232f` | Existing project accent and restrained signal color |
| Aged gold | `#bd8d3e` | Small editorial highlights and decorative route line |
| Night green | `#182d2c` | High-contrast dark surface |

### Cultural visual language

- Use Cantonese Han typography and the language markers 粵語 / 廣東話 as meaningful content, not decorative pseudo-Chinese.
- Use restrained jade, cinnabar, warm paper, signage-like rules and urban grid geometry.
- Avoid generic “Chinese” stock motifs, tourist clichés, unlicensed transit marks, external image assets and remote fonts.
- The converter hero may use an original CSS-only typographic panel; it must remain decorative (`aria-hidden`) while the pipeline itself remains real semantic text.

### Hierarchy and disclosure

- The main task is the input. The primary action must be visually obvious; clear/reset is quiet.
- Jyutping → IPA → Ukrainian is a numbered, inspectable sequence. Color accents distinguish stages but do not assert linguistic authority.
- Token-level diagnostics and long methodological caveats remain available in native disclosure widgets so they do not compete with the everyday conversion flow.
- Keep the uncertainty panel visible when the engine reports issues. Never hide or soften uncertainty to improve aesthetics.

### Implementation boundary

The converter-specific identity layer is `src/styles/cantonese-identity.css`, loaded only on `index.html` and `cantonese.html`. It adds no external dependencies, fonts, network calls or imagery. Existing engine IDs and copy hooks are stable.
