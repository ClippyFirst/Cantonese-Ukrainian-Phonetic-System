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

Exact PR-head Quality CI passed all 5 jobs (run `50524116344`); browser regression passed. After merge, main Quality CI passed all 5 jobs (run `50524378198`), GitHub Pages deployment passed (run `50524378199`), and research benchmark runner passed (run `50524378235`).

## Task ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| Reuse and refine content skill | DONE_VERIFIED | Skill updated with project-specific language rules; test suite exercises key constraints. |
| Rewrite user guide | DONE_VERIFIED | Current pipeline, how-to, statuses, apostrophe and limitations explained in Ukrainian. |
| Localize technical table labels | DONE_VERIFIED | Main and compatibility route changed together; alias-equality test guards drift. |
| Reconcile README introduction | DONE_VERIFIED | Ukrainian status and product summary; deeper developer reference intentionally remains partly English. |
| Methodology linguistic fact-check | PARTIAL | Existing caveats retained; independent Cantonese/Ukrainian expert review remains a separate linguistic acceptance gate. |
| Full-site copy audit beyond active Cantonese routes | DEFERRED | Legacy Mandarin pages and archived historical research notes are outside this Cantonese public-content pass. |

**Scope boundary:** No phonetic engine, IPA data, Ukrainian mapping, conversion behavior, or benchmark result was changed. This pass improves explanation and editorial consistency only.


## Final verification — 2026-12-19

- PR #17 merged by squash; main commit: `f6104f4e67fc113166232ce6a46df75a66b2cb6d`.
- Exact PR-head Quality CI `50524116344`: success, 5/5 jobs; Python 3.10–3.13 matrix and verify job passed, including JavaScript/content regression tests and 35 browser regressions.
- Initial run `50523965713` failed one newly added test because the test expected the adjective form `тонового сандхі`, while the guide correctly used the noun phrase `Тонове сандхі`. The assertion was corrected to test the stable term `сандхі`; the full exact-head CI then passed. No product copy or runtime defect was involved.
- Final-main Quality CI `50524378198`: success, 5/5 jobs.
- GitHub Pages deployment `50524378199`: success on the final main commit.
- Research benchmark runner `50524378235`: success. This is workflow/protocol smoke, not linguistic accuracy evidence.
- Visual QA screenshot artifact `17324123438` was generated by the exact PR-head browser workflow; browser tests passed. No claim of physical-device or screen-reader testing is made.

 
## Full public-surface editorial pass — 2026-12-19

**Scope extension:** the earlier audit explicitly deferred legacy Mandarin pages. This follow-up closes that editorial scope item without treating legacy material as current Cantonese functionality.

- Reused the existing `.agents/skills/cantonese-content/SKILL.md` and `.agents/skills/anti-ai-slop/SKILL.md`; no duplicate skills or copied upstream skill text were added.
- Fixed a Markdown formatting defect in the content skill: project-specific constraints had been stored as literal `\n` sequences instead of separate Markdown lines. The skill now also requires review of compatibility routes, documentation entry points and legacy pages.
- Marked `mandarin.html` and `methodology.html` visibly as archived Mandarin/Pǔtōnghuà material, added `noindex,follow` metadata and linked readers back to the active Cantonese converter. The underlying legacy tool and linguistic content were not revalidated or changed.
- Added a Ukrainian-facing README entry-point section linking the converter, user guide, methodology and documentation index; explicitly described the two Mandarin pages as historical and outside the current build.
- Corrected the documentation index label from the stale “українська практична пропозиція” to “Правила української практичної транскрипції”.
- Added regression tests for archive markers, robots metadata, links to the active product, README/documentation navigation and Markdown formatting in the content skill.

### Updated task ledger

| Task | Status | Evidence / acceptance |
|---|---|---|
| Cantonese converter, compatibility route and methodology copy | DONE_VERIFIED | Existing exact-main Quality CI and content tests; no copy/runtime regression. |
| User guide, README opening and Ukrainian terminology | DONE_VERIFIED | Existing guide/content regression suite. |
| Legacy Mandarin route disclosure | DONE_VERIFIED | Both HTML pages visibly identify archived scope, carry noindex metadata and link to the current converter; new tests added. |
| Documentation navigation and index terminology | IMPLEMENTED — verification pending | README and docs index now expose user entry points and current terminology; new tests added. |
| Content skill Markdown integrity and full-surface workflow | IMPLEMENTED — verification pending | Literal escaped newlines removed; skill now covers compatibility and legacy surfaces; new test added. |
| Independent linguistic fact-check | PARTIAL / BLOCKED | Requires qualified Cantonese phonetic and Ukrainian orthographic reviewers; copy editing cannot supply this evidence. |
| Native-reader usability evaluation | BLOCKED | Requires recruited Ukrainian readers and a documented evaluation protocol. |

**Scope boundary:** no Cantonese/Mandarin conversion logic, phonetic engine, IPA data, Ukrainian mapping, corpus, benchmark or legacy pronunciation mapping was changed. This pass clarifies status and navigation only. Exact-branch CI, browser regression and Pages deployment are the acceptance gate for the new edits.

 
### Final verification for the full public-surface pass

- PR #19 merged by squash as `28f5cffe3fe576c2a89d30b2e549a80e3bbdc505`; final implementation branch head was `11130c476d43f9c7c797208ba38b7f4bcd28fd51`.
- Post-merge Quality CI `50526806485`: success, 5/5 jobs. GitHub Pages deployment `50526806535`: success. Research benchmark runner `50526806549`: success (workflow smoke only; not linguistic accuracy evidence).
- No open PRs remained after merge.

- PR #19 exact final head: `506953833a24a7b022d134f8e506de630d7eb4c2`.
- Quality CI run [50526234320](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50526234320): **success, 5/5 jobs**. Python 3.10–3.13 package matrix passed; JavaScript/integration tests passed, including all 10 content assertions; 35 browser regressions passed; production build, generated-data determinism, release checks and benchmark protocol checks passed.
- Visual QA artifact `17325570737` was generated by the exact-head browser workflow. The content tests check the legacy disclosures and links; this pass makes no new claim of physical-device or assistive-technology testing.
- Initial run `50526115951` exposed an overly narrow test assertion: it required the phrase “поточного кантонського” on both pages, while the methodology page correctly says it is not the methodology for the Cantonese converter. The assertion was changed to test the shared Cantonese reference; the corrected exact-head run passed. No page copy or product behavior defect was found.
- Updated task ledger: all editorial implementation tasks in this pass are **DONE_VERIFIED**. Linguistic expert review and native-reader evaluation remain PARTIAL/BLOCKED and are not resolved by content QA.


## Reader-first public content refinement — 2026-12-19

**Scope:** a new visitor-facing content pass after the previously completed editorial work. This is not a re-report of PRs #15, #17 or #19.

### Skills reused

- `.agents/skills/cantonese-content/SKILL.md`: task-first Ukrainian copy, precise pipeline terminology, evidence boundaries and first-time reader comprehension.
- `.agents/skills/anti-ai-slop/SKILL.md`: retain the product as a restrained working tool; avoid marketing filler, invented claims and decorative content.

### Public changes

- The converter title and metadata now name the complete route: Hong Kong Cantonese → Jyutping → IPA → Ukrainian.
- The opening copy explicitly says that the tool transcribes pronunciation, does not translate meaning, and processes text locally in the browser.
- The homepage uses consistent formal address and exposes a first-party **Посібник** route from the primary navigation.
- Added `cantonese-guide.html` as a concise on-site guide. It explains how to start, what each output means, how to interpret engine alternatives and diagnostic statuses, the main research limitations, and local processing.
- Added the guide to Vite's multi-page build input so the route is included in the production site.
- The methodology now distinguishes LSHK Jyutping romanization from IPA and identifies the selected PyCantonese 5.0.0 broad-IPA convention. It explicitly avoids presenting that convention as an official LSHK IPA table and links to the documentary source cross-check.
- Updated the Markdown user guide, README entry points and documentation index; strengthened the reusable content skill with the same reader-facing contract.

### Scope boundary

No phonetic engine, IPA adapter, Ukrainian mapping, corpus, benchmark or conversion behavior changed. This pass clarifies how to use and interpret the existing prototype; it does not validate the linguistic correctness of its outputs.

### Verification ledger

| Task | Status | Acceptance |
|---|---|---|
| First-run homepage copy and navigation | DONE_VERIFIED | PR #23 merged; exact-head and post-merge Quality CI passed. |
| First-party guide page and production route | DONE_VERIFIED | Production build, guide navigation/mobile browser tests and GitHub Pages deploy passed. |
| Jyutping/IPA terminology and source-convention explanation | DONE_VERIFIED (editorial scope) | Source-linked wording and content regression tests passed; this is not independent linguistic adjudication. |
| User guide, README and docs index alignment | DONE_VERIFIED | 81 JavaScript/content tests and 39 browser regressions passed on the exact PR head. |
| No runtime or mapping changes | DONE_VERIFIED (scope inspection) | Changed-file diff contains only content, build-entry, tests and audit/handoff files. |
| Linguistic validation | BLOCKED / out of scope | Requires qualified Cantonese and Ukrainian reviewers plus independent reader evidence; copy changes cannot supply this. |

DONE_VERIFIED here means implementation, source-link consistency, production build, browser navigation and deployment were verified. It does not certify the linguistic correctness of Jyutping readings, IPA forms or Ukrainian adaptations.


### Final verification and hosting — 2026-12-19

- PR #23 merged by squash into `main`; merge commit: `6b5833547aadc03fa7852cf6f961662945324e57`.
- Exact-head PR Quality CI: run [#395 / 50544879844](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50544879844) — **success, 5/5 jobs**.
- Post-merge Quality CI: run [#396 / 50545165297](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50545165297) — **success, 5/5 jobs**.
- JavaScript/content tests: **81 passed, 0 failed**. Browser regression: **39 passed**. Python package matrix: Python 3.10, 3.11, 3.12 and 3.13 all passed. The same CI also passed Jyutping/IPA adapters, all 60 LSHK scheme-listed rimes, IPA-first Ukrainian adapter tests, full-text conversion, benchmark protocol, generated-data determinism, production build and release checks.
- GitHub Pages deployment: run [#31 / 50545165313](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50545165313) — **success**. New public guide route: https://clippyfirst.github.io/Cantonese-Ukrainian-Phonetic-System/cantonese-guide.html
- Direct HTTP retrieval through the available web viewer was unavailable; publication evidence is the successful GitHub Pages build and deploy job. Do not interpret that viewer limitation as a deployment failure.
- The repository remains an experimental research prototype. Linguistic expert review, independent IPA gold and native-reader evaluation remain blocked on qualified reviewers, rights-cleared evidence and participant access.
