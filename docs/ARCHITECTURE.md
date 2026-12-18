# Cantonese for Ukrainians — architecture

## Product boundary

The primary product is a static, offline Hong Kong Cantonese → Ukrainian transcription tool. The default browser route is `index.html`; its runtime is the Cantonese-specific code under `src/cantonese/`. The deployed Cantonese route does not import the inherited Mandarin/Pinyin conversion pipeline.

The old Mandarin implementation remains isolated in repository-only source files `mandarin.html`, `methodology.html`, `src/app/`, `src/data/`, `src/generated/`, and the `zhua` Python namespace. The Mandarin HTML pages are not Vite build entries and are not shipped in the public production site. Those modules and their Pinyin/three-system mappings are not Cantonese engines and must never be imported by Cantonese conversion.

## Cantonese runtime pipeline

```text
Hong Kong Cantonese Han text
→ ToJyutping candidate trie (browser to-jyutping@3.1.1)
→ Unicode code-point alignment + source spans
→ primary Jyutping reading(s) + alternatives
→ project Jyutping structural parser
→ typed broad IPA (segmental form + lexical tone/contour)
→ IPA-keyed Ukrainian practical proposal adapter
→ issue / candidate / uncertainty states
→ Cantonese DOM UI
```

**Hard boundary:** Ukrainian output is derived from the project's IPA adapter result, not independently from source Han characters or Jyutping graphemes. Unsupported IPA remains unresolved; review-required mappings remain labelled. The selected ToJyutping primary candidate is an engine decision, not adjudicated gold.

## Browser modules

- `index.html` — Cantonese product entry point.
- `cantonese.html` — compatibility entry point for the same Cantonese interface.
- `cantonese-methodology.html` — Cantonese-specific method and limitation page.
- `src/cantonese/text-ui.js` — Cantonese browser UI and controls.
- `src/cantonese/text-converter.js` — Han text, Jyutping candidates, spans and full-text orchestration.
- `src/cantonese/jyutping-ipa.js` — typed Jyutping parser and broad IPA adapter.
- `src/cantonese/ukrainian-practical.js` — IPA-keyed Ukrainian proposal.
- `src/styles/cantonese.css` — Cantonese-specific layout and visual rules.

The Cantonese UI does not import `src/main.js`, `src/app/pinyin-pro-adapter.js`, or the Mandarin CSV maps.

## Python engines

The primary import API is `cantonese_ukrainian.transcribe_cantonese_text()`; the primary CLI is `cantonese-ukrainian`. Python uses pinned `ToJyutping==3.2.0`, then the same typed project IPA and Ukrainian adapter contract. The repository-only `zhua` namespace is excluded from the Cantonese wheel and source distribution; no Mandarin CLI is packaged. The archived code is not called by the Cantonese API or CLI. The two ToJyutping package versions differ, so parity evidence remains limited to the explicitly recorded smoke fixtures.

## Research and acceptance boundaries

The project currently establishes engineering behavior, not independent phonetic accuracy. The following remain open: complete current-trie provenance and byte-identical rebuild; broader JS/Python parity; independently annotated, rights-cleared IPA gold; qualified specialist and native-reader review of Ukrainian proposals; validated lexical segmentation; sentence prosody and tone sandhi; manual production UI inspection.

Research and source-ledger files are not runtime dependencies. Preserve their provenance and do not convert research comparators into production dependencies without a license and data-scope audit.

## Legacy Mandarin boundary

The inherited Mandarin pipeline uses Pinyin, pinyin-pro/pypinyin and three Mandarin-specific Ukrainian mapping systems. Its product requirements and historical methodology are not applicable to Cantonese. Keep legacy changes isolated and never use its data, IPA maps, output conventions or test fixtures as Cantonese evidence.
