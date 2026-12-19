# Cantonese for Ukrainians

**Гонконгська кантонська вимова → LSHK Jyutping → IPA → українська практична транскрипція.** Сервіс транскрибує вимову, а не перекладає значення тексту.

**Статус: експериментальний дослідницький прототип; не готовий до лінгвістично підтвердженого релізу.** Головна сторінка [`index.html`](./index.html) і сумісний маршрут [`cantonese.html`](./cantonese.html) відкривають конвертер гонконгської кантонської. Успадковану реалізацію мандаринської збережено в [`mandarin.html`](./mandarin.html) як історичний матеріал репозиторію; її не включено до виробничої збірки й не пов'язано з кантонським інтерфейсом. Кантонський маршрут обробляє текст послідовно: основне читання та альтернативи ToJyutping → адаптер IPA проєкту → експериментальна українська практична транскрипція. Відкритими залишаються відтворюваність джерельних даних, незалежна перевірка IPA, сегментація слів і фахове оцінювання.

## Для користувачів

- [Відкрити кантонський конвертер](./index.html)
- [Посібник користувача на сайті](./cantonese-guide.html)
- [Посібник у Markdown](./docs/USER-GUIDE.md)
- [Методика роботи конвертера](./cantonese-methodology.html)
- [Повний індекс документації](./docs/INDEX.md)

Успадковані сторінки мандаринського конвертера (`mandarin.html`, `methodology.html`) збережені лише як історичний матеріал і не входять до поточної збірки.

## Interface and visual identity

The Cantonese converter now uses a Hong Kong harbour-inspired visual system, a clearer input → Jyutping → IPA → Ukrainian hierarchy, explicit conversion, and progressive disclosure for technical limitations. The audit and verification ledger are in [Cantonese UI/UX audit and redesign](./docs/audits/current/CANTONESE-UI-UX-AUDIT-AND-REDESIGN-2026-12-19.md).

## Current execution handoff

The canonical post-merge status, task ledger, deployment-verification boundary and remaining acceptance work are maintained in [Cantonese implementation handoff](./docs/audits/current/CANTONESE-POST-MERGE-HANDOFF-2026-12-18.md). Core corpus work (PR #1) and the Cantonese-first product/engine alignment (PR #5, squash merge `a1bf77d`) are on `main`; GitHub Pages deployment succeeded for that commit. This does not mean the experimental pipeline is linguistically validated or release-ready.

## Product target

- Variety: Hong Kong Cantonese.
- Romanization: official LSHK Jyutping.
- Pronunciation pipeline: Cantonese text → contextual Jyutping → structured syllable analysis → documented IPA → **one new Ukrainian practical transcription system**.
- Comparative starting point for the Ukrainian output: [Кантонско-русская практическая транскрипция](https://ru.wikipedia.org/wiki/Кантонско-русская_практическая_транскрипция), adapted to Ukrainian phonetics and orthography rather than copied literally.

The inherited Mandarin methods Кірносова, Кірносова—Цісар and НАНУ are not three Ukrainian Cantonese systems. Their CSV and generated mappings are quarantined from Cantonese output development.

## Experimental Cantonese component

A standalone experimental LSHK Jyutping syllable parser and broad IPA adapter now exists at `src/cantonese/jyutping-ipa.js`. A separate reference file covers all 60 scheme-listed rimes plus the two syllabic nasals, with explicit character-table attestation and a flagged `oei` source discrepancy. A matching experimental Python adapter lives in `python/src/cantonese_ukrainian/ipa.py`; both adapters distinguish official scheme membership from character-table attestation. An IPA-first Ukrainian practical adapter proposal is also implemented in `src/cantonese/ukrainian-practical.js` and mirrored in Python; its 60-rime outputs are proposals, with aspiration and front-rounded vowels still under review. Its 2,336-form attestation list is pinned to the LSHK character table; its IPA convention is based on Matthews & Yip (2011: 461–463), following PyCantonese 5.0.0. Run `npm run test:cantonese-ipa` for its focused regression tests. The separate Cantonese text path now uses pinned `to-jyutping@3.1.1` in the browser and `ToJyutping==3.2.0` in Python. It preserves per-code-point source spans, candidates, multiple syllables per character, punctuation, unresolved characters and typed IPA/Ukrainian statuses. It is linked from the main navigation. Its output is syllable-spaced; lexical word boundaries are not asserted. Python/JS engine package versions differ, so exact engine parity remains a verification task.

## User interface and Python quick start

The dedicated [Cantonese methodology](./cantonese-methodology.html) explains the Jyutping → IPA → Ukrainian pipeline. For offline Python use, install `python/` and run `cantonese-ukrainian "香港人講廣東話。"`; `--show-intermediates` displays Jyutping and IPA, while `--json` returns token/source-span details. The inherited `zhua` source is archived under `python/src/zhua/` and excluded from the Cantonese wheel/sdist; no Mandarin CLI is shipped.

## Current research and specifications

- [Adaptation audit](./docs/CANTONESE-ADAPTATION-AUDIT.md)
- [Cantonese engine/source research](./docs/CANTONESE-ENGINE-SOURCE-RESEARCH.md)
- [Cantonese phonological token contract](./docs/CANTONESE-PHONOLOGICAL-TOKEN-CONTRACT.md)
- [Third-party licenses and attribution](./THIRD_PARTY_NOTICES.md)
- [Ukrainian practical transcription proposal](./docs/CANTONESE-UKRAINIAN-PRACTICAL-TRANSCRIPTION.md)

The Ukrainian proposal explicitly distinguishes /ts/ → ц from [tɕ]/[tʃ] → ч; /h/ from /x/ (proposed г vs х); /ŋ/ from /n/; and reserves дз, дж and ґ for source-backed /d͡z/, /d͡ʒ/ and /g/. The owner-selected ASCII apostrophe marks aspiration; its reader usability and several vowel/rime choices remain under review. Proposed mappings are not validated gold.

## Ukrainian adapter philological review

The 2026-12-19 review adds a syllable-local Ukrainian orthographic stage for /j/ + supported vowels (я/є/ї/ю) and corrects three rime outputs that previously dropped their initial vowel (уй/ий/ой). Findings, remaining REVIEW_REQUIRED mappings and evidence boundaries are in [the Ukrainian philological review](./docs/CANTONESE-UKRAINIAN-PHILOLOGICAL-REVIEW-2026-12-19.md). This does not constitute native-reader validation or a release-ready transcription standard.

## Current Cantonese converter

Open the main [`Кантонський конвертер`](./index.html). The default browser page is Cantonese; the inherited Mandarin converter is retained separately at [`mandarin.html`](./mandarin.html). The Python API is `cantonese_ukrainian.transcribe_cantonese_text()`.

- Engine reading selection: ToJyutping (contextual candidate trie; not accepted as gold).
- IPA: repository-owned Jyutping parser and broad IPA adapter, with lexical tone retained in the IPA output.
- Ukrainian: repository-owned IPA-keyed experimental transcription; rows remain `PROPOSED` or `REVIEW_REQUIRED`, and unsupported IPA is left unresolved.
- Text output currently spaces syllables and preserves source punctuation; it does not claim validated lexical word segmentation.
- The pre-trie ToJyutping preprocessing path is traced to a pinned Rime dictionary and OpenCC conversion, but later upstream commits changed the shipped trie without publishing matching source snapshots or a builder. Complete current-trie provenance and byte-for-byte reproducibility remain unresolved. See the source research and third-party notices.
- IPA benchmark protocol and dataset assessment: [`research/cantonese-ipa-benchmark/`](./research/cantonese-ipa-benchmark/README.md). No independently verified IPA reference records have been admitted.

## Remaining acceptance gates

1. Reconstruct the complete source inventory and build recipe for the current upstream trie; pin source snapshots, encoder and historical OpenCC version, then attempt a byte-identical rebuild.
2. Expand JS/Python parity beyond the six NOT_GOLD smoke fixtures and 25 aligned character rows; do not treat differential agreement as accuracy.
3. Obtain rights-cleared Cantonese audio/transcripts, two independent qualified IPA annotators, adjudication and leakage-safe speaker/session/source splits; publish no accuracy score before this gate is met.
4. Evaluate a licensed, browser-compatible lexical segmenter with source-offset parity and measured payload/load cost. Keep sentence prosody and tone sandhi as separate evidence-backed work.
5. Obtain independent Cantonese phonetic, Ukrainian phonological/orthographic and native-reader review of the proposed Ukrainian output.
6. Revisit release readiness only after the above linguistic, reproducibility and product acceptance gates have evidence.

## Inherited implementation (not Cantonese-capable)

The inherited Mandarin converter remains a separate product path and is not Cantonese-capable. The experimental Cantonese pipeline is separate and has its own browser/Python APIs and dedicated tests. Quality CI now exercises those Cantonese paths, adapters, data validators and browser behavior; a green run establishes engineering integrity, not independent pronunciation accuracy or linguistic acceptance.

Do not run a production build and infer that the product is Cantonese-ready. Do not add Cantonese entries to the inherited Mandarin CSV.

## Development environment

The repository expects Node.js >=22.12.0. The current verification commands include:

~~~bash
npm ci
npm test
npm run test:cantonese-ipa
npm run test:cantonese-rimes
npm run test:cantonese-ukrainian
npm run test:cantonese-text
npm run validate:third-party-notices
npm run build
npm run check:release
~~~

Quality CI also runs Python 3.10–3.13, benchmark/corpus guards and browser regressions. These tests validate the implemented software contract; they do not replace independent IPA gold, expert review or a pronunciation accuracy benchmark.

## Release status

**Not release-ready; an experimental end-to-end text path now exists.** The identified ToJyutping package is BSD-2-Clause; known Rime-derived source data is CC BY 4.0, and the historical OpenCC transformation is Apache-2.0. Required notices are recorded in `THIRD_PARTY_NOTICES.md` and shipped in the site bundle. Remaining gates are exact current-trie provenance/reproducibility, broader JS/Python parity, independent IPA gold, validated segmentation/prosody, and specialist/native-reader approval of Ukrainian mappings.


## Independent Cantonese → IPA benchmark research

See [`research/cantonese-ipa-benchmark/README.md`](../research/cantonese-ipa-benchmark/README.md) for the source comparison, licensing limits and executable IPA-PER/tone/coverage scorer. The public yue-g2p-benchmark and xjyutping published scores evaluate Han-to-Jyutping, not direct IPA accuracy. SpiCE's existing phone tier is force-aligned from a PyCantonese-derived pronunciation dictionary and was not manually corrected; it is not independent IPA gold. HKCAC has historical IPA transcription and CUSYL is a strong syllable/acoustic candidate, but access, rights and label formats are not yet admitted.
