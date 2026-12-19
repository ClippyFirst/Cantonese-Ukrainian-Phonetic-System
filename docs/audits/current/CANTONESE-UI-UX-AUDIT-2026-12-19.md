# Cantonese interface UX/UI audit and redesign — 2026-12-19

## Scope and baseline

- Repository: `ClippyFirst/Cantonese-Ukrainian-Phonetic-System`
- Starting `main`: `7bda343dbacdb6673af4c0aa5ba6c521dd4c8465`
- Public product target: `index.html` and its compatibility entry `cantonese.html`; the methodology page remains a supporting route.
- This is a Cantonese-only research workbench. It is not a generic language landing page and must not reintroduce Mandarin/Pinyin controls or comparison UI.

## Audit findings

| Priority | Finding | User impact | Disposition |
|---|---|---|---|
| P1 | The existing visual language was inherited from a Mandarin-oriented converter and mainly used generic red/grey editorial styling. | Weak Cantonese identity; the interface felt like a generic text utility. | Add a distinct Hong Kong/Cantonese identity layer without changing engine contracts. |
| P1 | Header and hero used a single-column text-only composition with no memorable Cantonese visual cue. | No immediate cultural or product recognition. | Split hero: concise product proposition plus an original CSS-built Hong Kong typographic/signage panel. |
| P1 | The pipeline was explained in a subtitle but not visually structured. | Users could miss why Jyutping and IPA are shown before Ukrainian. | Add a compact, numbered three-stage rail in actual processing order. |
| P2 | The main input surface, controls and outputs had similar visual weight; the conversion action did not lead the hierarchy. | Harder to understand where to begin and what matters. | Strengthen the input surface and primary action; quieten the clear action. |
| P2 | Technical details and limitations occupied always-visible space beneath the converter. | Important but secondary caveats competed with the main task. | Keep them available in native disclosure panels, not permanently expanded blocks. |
| P2 | Token-level detail was available but visually dense. | Expert diagnostics competed with the primary result. | Preserve the full table behind a clear “Детальний розбір” disclosure and keep horizontal scrolling local to the table. |
| P2 | Navigation exposed an adaptation audit as a top-level user destination. | Internal research material competed with the user-facing task. | Keep Methodology and Research as the public-facing navigation destinations; link the repository for deeper evidence. |
| P2 | The three output cards lacked a consistent, meaningful stage identity. | The transformation chain was harder to scan. | Give Jyutping, IPA and Ukrainian distinct but restrained stage accents; do not visually claim one is more linguistically authoritative. |
| P3 | Mobile layout needed to balance navigation, pipeline labels, input actions and decorative identity. | Risk of crowding or overflow at narrow widths. | Add explicit 680px/390px layouts and retain 320px overflow coverage. |

## Design direction

**Hong Kong urban editorial / linguistic field notebook.** The cultural association is conveyed through a restrained jade-green/cinnabar/aged-paper palette, Cantonese Han typography, grid geometry reminiscent of street signage and transit wayfinding, and an original typographic panel using 粵語 / 廣東話. It intentionally avoids stock skyline photography, generic dragon/lantern motifs, external image/font dependencies, and borrowed transit logos.

The new visual layer is additive: the existing CSS variables and component/DOM contracts remain intact. No conversion logic, IPA mapping, corpus, engine dependency, or uncertainty policy is changed.

## Changes in this batch

- Reworked the header, navigation, hero, pipeline explainer, input controls, results hierarchy, disclosures and footer on both public converter entry points; aligned the methodology route with the same brand and stage language.
- Added `src/styles/cantonese-identity.css`, loaded after existing styles on both pages.
- Kept all JavaScript-facing IDs and `data-cantonese-copy` hooks unchanged.
- Kept Jyutping → IPA → Ukrainian order and the existing uncertainty, provenance, token and limitation content.
- Moved detailed token rows and the long limitations note into native `details/summary` disclosures.
- Added no remote assets, web fonts, scripts, runtime dependencies, analytics or network calls.
- Added responsive treatment for desktop, tablet and narrow mobile widths; retained visible focus and reduced-motion handling.

## Reused work and branch reconciliation

- Existing `fix/cantonese-first-product-interface-2026-12-18` (PR #5) is already merged and is the baseline, not something to replay.
- Existing `feat/cantonese-first-homepage-2026-12-18` (PR #4) was closed unmerged and diverges from current main; it was inspected for history but not merged or cherry-picked.
- Existing `docs/DESIGN-SYSTEM.md`, methodology route, screenshot evidence test, accessibility checks and conversion DOM contracts were retained and extended.
- No existing user branches were deleted, rewritten or force-pushed.

## Verification ledger

| Check | Status | Evidence |
|---|---|---|
| Repository and branch inspection | DONE_VERIFIED | Current main and historical PR/branch state inspected. |
| Static markup/DOM contract preservation | DONE_VERIFIED | Existing IDs and copy hooks retained in both converter entry points. |
| Automated browser, accessibility, build and visual checks | TODO until PR CI completes | Run on the exact PR head; do not infer a pass from historical runs. |
| Manual screen-reader/device review | BLOCKED | Requires physical devices and NVDA/VoiceOver/TalkBack; automated tests are not a substitute. |
| Visual screenshot review | PARTIAL | CI screenshot artifact is required; no local browser is available in this execution environment. |

## Acceptance criteria

- The root and compatibility converter pages use the same Cantonese-first composition.
- No Mandarin/Pinyin selector, Mandarin voice, or inherited comparison card is introduced.
- The input and three output stages remain functional with existing JS hooks.
- The methodology page continues to use the shared base theme without requiring the Cantonese-only decorative panel.
- No remote asset or dependency is added.
- No horizontal overflow at 320, 360, 390, 430 and 1280 CSS px; keyboard focus, semantic landmarks, 200% text resizing and reduced-motion behavior remain valid.
- CI screenshot artifact and exact-head quality run are reviewed before calling this redesign verified.

**Readiness:** design implementation proposed on a dedicated branch; not merged or deployed until review and exact-head CI.
