# Public content and editorial audit — 2026-12-19

**Scope:** Ukrainian-facing copy, terminology, usage guidance and repository summaries for the Hong Kong Cantonese converter. This is an editorial/technical-content audit, not a linguistic validation of the transcription system.

## Skills applied

- `.agents/skills/cantonese-content/SKILL.md` — evidence-gated Ukrainian copy, reader intent, terminology and factual boundaries.
- `.agents/skills/anti-ai-slop/SKILL.md` — removes promotional filler and treats the product as a working tool rather than a marketing page.

The existing content skill was reused and tightened; no duplicate content skill was introduced. Its project-specific constraints now include the owner's ASCII-apostrophe aspiration convention, correct Jyutping-vs-IPA terminology, engine-candidate caution and Ukrainian-facing technical labels.

## Audit findings

| Surface | Finding | Action |
|---|---|---|
| User guide | Stale wording called the output a “українська пропозиція”; did not explain the owner's apostrophe convention. | Rewrote as a practical, task-oriented guide; documented the apostrophe as a project convention and distinguished it from /x/. |
| Technical token table | Two source-offset headings were English-only and opaque to Ukrainian readers. | Localized the headings and clarified alternative readings and Ukrainian output. |
| README opening | Status and first product summary switched to English despite a Ukrainian headline. | Rewrote the status and entry summary in Ukrainian; retained English in deeper developer-facing material where it remains useful. |
| Content skill | Did not explicitly encode the owner's aspiration-marker decision or distinguish romanization from IPA in its terminology table. | Added binding project-specific editorial constraints. |
| Methodology and converter | Existing text already explained the pipeline, experimental status, absent independent IPA gold, syllable spacing and unmodeled tone sandhi. | Preserved these caveats; no unsupported claims or new linguistic examples were added. |

## Editorial decisions

- Jyutping is described as a Cantonese romanization scheme, not as IPA or a “phonetic alphabet”.
- The public term is **українська практична транскрипція**. “Пропозиція” is not used as the user-facing product label.
- The ASCII apostrophe in `п'`, `т'`, `к'`, `ц'`, `кв'` is explicitly described as an owner-selected project convention. It is not represented as a general Ukrainian orthographic rule. Ukrainian `х` remains distinct and is reserved for the mapped IPA /x/.
- ToJyutping's primary reading and alternatives are engine output, not independently adjudicated truth.
- Broad IPA is not described as narrow transcription, a recording-based measurement or guaranteed exact pronunciation.
- The current syllable-spaced output is not called word segmentation; tone sandhi and sentence prosody are not claimed as implemented.
- No accuracy, expert approval, native-speaker acceptance or independent gold-corpus claim is added.

## Verification plan and acceptance

Regression tests in `tests/cantonese-content.test.mjs` now cover:
- reader-facing terminology in the user guide;
- presence of the owner-selected apostrophe explanation;
- absence of stale “proposal” and unexplained “IPA gold” wording;
- Ukrainian labels for source offset columns.

The full Quality CI and browser regression must pass on the exact PR head before merge. Pages deployment must then succeed on the merge commit before the content is described as published.

## Task ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| Reuse and refine content skill | DONE_PENDING_CI | Skill updated with project-specific language rules; test suite exercises key constraints. |
| Rewrite user guide | DONE_PENDING_CI | Current pipeline, how-to, statuses, apostrophe and limitations explained in Ukrainian. |
| Localize technical table labels | DONE_PENDING_CI | Main and compatibility route changed together; alias-equality test guards drift. |
| Reconcile README introduction | DONE_PENDING_CI | Ukrainian status and product summary; deeper developer reference intentionally remains partly English. |
| Methodology linguistic fact-check | PARTIAL | Existing caveats retained; independent Cantonese/Ukrainian expert review remains a separate linguistic acceptance gate. |
| Full-site copy audit beyond active Cantonese routes | DEFERRED | Legacy Mandarin pages and archived historical research notes are outside this Cantonese public-content pass. |

**Scope boundary:** No phonetic engine, IPA data, Ukrainian mapping, conversion behavior, or benchmark result was changed. This pass improves explanation and editorial consistency only.
