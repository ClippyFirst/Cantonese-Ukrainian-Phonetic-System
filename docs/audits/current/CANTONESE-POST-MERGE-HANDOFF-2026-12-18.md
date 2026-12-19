# Cantonese implementation handoff — 2026-12-18

**Repository:** https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System  
**Default branch:** `main`  
**Merged implementation PR:** [#1](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/pull/1)  
**Merge commit:** `8e9ce618f6dc7253b9c68bf65d6dcf825eaa2bde`  
**Implementation branch:** `chore/mirror-chinese-base-2026-12-17`  
**Implementation head:** `cb7dac64cc1812b848e4e86420509e2eac8896d0`

## Current state

PR #1 was marked ready for review and merged into `main` on 2026-12-18. It contained 270 commits, 200 changed files, 34,189 additions and one deletion. The merge used a normal merge commit; no force-push or branch deletion was performed.

The PR-head workflows immediately before merge were both successful:

- [Quality checks #198](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50344584570) — success.
- [Cantonese G2P smoke #101](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50344584533) — success.

The Quality workflow covered five jobs. The G2P smoke covered six `NOT_GOLD` fixtures / 25 aligned rows. These establish engineering checks and bounded smoke parity, not independent pronunciation accuracy.

The repository's `.github/workflows/pages.yml` is configured to deploy on pushes to `main`. The merge was therefore expected to trigger a Pages build/deployment. At handoff time, no push-event workflow run or live Cantonese Pages URL had been verified; do not claim deployment success until the Pages build and deploy jobs complete and the site is manually inspected.

## Pipeline and preserved implementation

The experimental flow is:

`Cantonese Han text → ToJyutping contextual reading/candidates → project Jyutping/IPA adapter → Ukrainian practical proposal`

The implementation includes separate browser and Python APIs, source spans, candidate readings, lexical tones, IPA, Ukrainian proposal status, unsupported-character handling and abstention. The inherited Mandarin path remains separate; its three Ukrainian systems and CSV data are not Cantonese output mappings.

The Ukrainian output is a proposal, not a validated standard. Syllable spacing is not verified lexical word segmentation. Sentence prosody and tone sandhi are not claimed as implemented. PyCantonese is a research comparator, not an adjudicator.

## Task ledger

| ID | Status | Acceptance evidence still required |
|---|---|---|
| YUE-011 — ToJyutping license and current-trie provenance | PARTIAL | Complete later-trie source inventory, pin encoder and historical OpenCC version, and attempt byte-identical rebuild. Existing package/source licenses and notices are recorded. |
| YUE-012 — Experimental text → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | No additional engineering acceptance; linguistic validity remains outside this status. |
| YUE-013 — IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Admit independently annotated gold rows before reporting accuracy. Gold corpus is currently empty. |
| YUE-014 — Ukrainian practical spelling | PARTIAL | Independent Cantonese phonetic and Ukrainian orthographic review plus native-reader evaluation. |
| YUE-015 — JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD fixtures only) | Broader dictionary/corpus parity remains unverified; smoke parity is not accuracy. |
| YUE-016 — Word segmentation and sentence prosody | PARTIAL | Select a licensed segmenter, test browser payload/CSP/network behavior and cross-runtime source offsets; separately establish prosodic evidence. |
| YUE-017 — Independent IPA gold | BLOCKED | Rights-cleared speech/text, two qualified independent annotators, declared IPA convention, adjudication and leakage-safe splits. |
| YUE-018 — Public validated release | BLOCKED | Close independent linguistic acceptance, gold accuracy evidence, trie reproducibility, product acceptance and live deployment/manual QA. |

## Remaining work, in dependency order

1. **Deployment verification:** inspect the push-triggered Pages workflow on the merge SHA; confirm both build and deploy jobs; manually inspect the published page at desktop and mobile widths and record evidence.
2. **Trie provenance:** inventory exact upstream snapshots and builder/encoder/OpenCC versions; rebuild and compare bytes. If upstream artifacts are unavailable, record the exact missing source and keep this task PARTIAL.
3. **Independent pronunciation evidence:** obtain rights-cleared data and qualified annotators; adjudicate the target IPA convention; keep source/speaker/session groups isolated across development and held-out sets.
4. **Ukrainian adaptation review:** have Cantonese and Ukrainian specialists review mappings, followed by native-reader evaluation. Preserve disputed and unsupported forms rather than guessing.
5. **Segmentation/prosody:** evaluate a licensed browser-compatible segmenter with measured bundle/load cost and exact offset parity. Treat lexical boundaries, sentence prosody and tone sandhi as separate claims.
6. **Re-run acceptance:** after changes, run the repository's clean-install, data, Python/JS, browser, build, release, benchmark and parity gates on the exact candidate SHA. Do not report benchmark accuracy until gold acceptance is complete.

## Release classification

**Engineering-verified research prototype; not release-ready as a validated transcription service.** Green CI does not establish linguistic accuracy. No independent IPA gold score, specialist sign-off, full current-trie reproducibility, or verified live Pages deployment is claimed here.

## Branch / PR hygiene

- PR #1 is merged. Its implementation branch is preserved.
- The two research branches previously reconciled into PR #1 remain preserved; no user branch was deleted.
- This handoff is maintained on a separate documentation branch and should be merged only after its own checks pass.


## Post-merge CI incident and repair — 2026-12-18

The first push to `main` triggered Pages deployment successfully ([run 50377876877](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50377876877)). The same merge commit also triggered Quality checks and Research benchmark runner:

- Quality checks [run 50377876992](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50377876992): failed because GitHub-hosted runners could not connect to `github.com:443` during `actions/checkout@v4` in the main verify job and Python 3.13 matrix job. Python 3.10–3.12 matrix jobs succeeded. This is an infrastructure/network failure; a successful rerun on a reachable runner is still required.
- Research benchmark runner [run 50377876972](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50377876972): its regression test command ran 95 tests, 93 passed and two JS↔Python tests failed because `No module named zhua`. Inspection found that this workflow installed Node dependencies but did not install the local Python package before running `npm test`. The workflow is amended in follow-up PR #2 to install `python[test]` before the cross-runtime tests. This repair requires its own successful CI run after merge.
- PR #2 also links this handoff from README. It is open pending checks; no claim of merge is made.

The Pages workflow completed successfully, but the public site has not yet passed a manual visual/mobile smoke inspection. Deployment success is not product or linguistic acceptance.


## Final post-merge verification — 2026-12-18

This section supersedes the earlier interim statements above that PR #2 was still open or that its post-merge workflows were pending.

- PR #2 (canonical handoff + missing Python package installation in the research benchmark workflow) was merged into `main`: https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/pull/2
- Final verified `main` merge commit at this check: `344384939906fd5cff66a27c942f1b8010e2bdb7`.
- PR #2 Quality CI: [run 50378223240](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50378223240) completed successfully, all five jobs passed.
- Post-merge Quality checks: [run 50390864503](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50390864503) completed successfully, all five jobs passed, including Python 3.10, 3.11, 3.12 and 3.13.
- Post-merge Research benchmark runner: [run 50390864479](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50390864479) completed successfully; all three jobs passed. This verifies the workflow repair and configured smoke/regression execution, not phonetic accuracy.
- Post-merge GitHub Pages workflow: [run 50390864370](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50390864370) completed successfully; both build and deploy jobs passed. Manual visual inspection at desktop/mobile widths remains unperformed and is not claimed.
- The earlier checkout/network failures and missing-`zhua` benchmark failures are superseded by these successful post-merge runs. They remain useful incident history, not current CI failures.
- Current open issue search returned no open issues. Recent PR listing shows PR #1 and PR #2 merged; no open PRs were returned.
- Research branches `feat/cantonese-end-to-end-benchmark-2026-12-18` and `research/gold-corpus-leakage-groups-2026-12-18` remain preserved; no branch deletion or force-push was performed.

### Final status

The engineering implementation, CI repair, benchmark workflow execution, documentation handoff and automated Pages deployment are merged and verified on the recorded main commit. The project remains an **engineering-verified research prototype, not a validated release**. Outstanding acceptance is evidence-limited: independent rights-cleared IPA gold with two qualified annotators and adjudication; specialist/native-reader approval of Ukrainian adaptation; complete current-trie provenance and byte-identical reproducibility; broader full-dictionary JS/Python parity; lexical segmentation/prosody validation; and manual desktop/mobile site QA. These cannot responsibly be marked complete without the required external data, qualified reviewers, and inspection evidence.


## Initial Cantonese-first product interface correction — 2026-12-18

> Historical branch-creation notes follow. Their initial route/build decisions were superseded by the final Cantonese-only product boundary recorded in the 2026-12-19 section below.

The default product entry point previously opened the inherited Mandarin/Pinyin converter, while the Cantonese text converter was only available at a secondary `cantonese.html` route. This was a product-positioning defect: a Cantonese project presented a generic Chinese/Mandarin-first interface even though the Cantonese engine and research were separate.

A dedicated branch now makes the Cantonese experience the default:
- `index.html` is now the Hong Kong Cantonese → Jyutping → IPA → Ukrainian proposal interface.
- `cantonese.html` remains an equivalent compatibility route.
- The inherited Mandarin/Pinyin UI is preserved at `mandarin.html`, clearly labelled as Mandarin/Putonghua and removed from the default route.
- Cantonese navigation points to Cantonese adaptation research and the separate Mandarin page; Mandarin methodology is explicitly labelled Mandarin-only.
- Package identity/description and Vite build entries now identify the Cantonese product and include the retained Mandarin page.
- Browser tests are retargeted to the explicit Mandarin route and expanded to assert that the root route is Cantonese and the legacy Mandarin route remains separately available.

Status at branch creation: implementation committed on `fix/cantonese-first-product-interface-2026-12-18`; automated CI and browser regression evidence pending. This corrects product entry-point identity, not the linguistic acceptance blockers listed above. It does not imply that Ukrainian Cantonese mappings or pronunciation accuracy are validated.


## Cantonese-only product and engine alignment — 2026-12-19

The product entry point is Cantonese. The browser route uses only src/cantonese/ and does not import the inherited Pinyin conversion pipeline. Added cantonese-methodology.html and wired it into Vite and release checks. Rewrote current architecture, product requirements and user guide around Hong Kong Cantonese. Made cantonese_ukrainian the primary Python API, renamed the Python distribution to cantonese-ukrainian-transcription, and added a cantonese-ukrainian CLI with Ukrainian-only, intermediate and JSON modes plus regression tests. The historical zhua Python source remains repository-only and is excluded from the Cantonese wheel/sdist; the distribution exposes no Mandarin CLI. Archived tests live under python/legacy_tests and are not active package CI. This is scope alignment, not linguistic validation; full JS/Python engine parity and independent gold remain open.

The production Vite build now includes only the Cantonese converter, its compatibility URL and the Cantonese methodology page. The inherited Mandarin HTML pages remain repository-only and are explicitly rejected by the release checker if they appear in dist/. Pinyin JS packages were moved to development dependencies so they are not part of the production runtime dependency set.

### Python distribution boundary correction

The Cantonese wheel and source distribution now include only the `cantonese_ukrainian` package and the `cantonese-ukrainian` console command. The historical `zhua` namespace, its Pinyin code and `chuktrans` command are excluded from wheel/sdist; `python/legacy_tests/` preserves its old regression suite outside active package CI. The default package has no Pypinyin dependency. This supersedes the earlier interim note describing Pypinyin as an optional installed extra.

### Active browser test scope

The active Playwright directory now contains Cantonese-only browser coverage (root and compatibility routes, methodology, keyboard/accessibility, responsive layout, copy behavior and visual screenshots). The inherited Mandarin converter/tone browser suites were moved to `tests/legacy-mandarin-browser/`, outside the active Playwright test directory. The static source audit continues to assert that the legacy files remain clearly scoped and are not shipped.


## Final product alignment, verification and deployment — 2026-12-19

### Git state and PR reconciliation

- Starting `main` before the Cantonese product-alignment work: `1e13d638e4a2fbe979cef5b798ba9803a03c1596` (the base recorded by PR #5 at creation).
- Dedicated implementation branch: `fix/cantonese-first-product-interface-2026-12-18`; final branch head before merge: `582bcbcaa6fb74ce6da9295c980408d7032ec6bd`.
- PR #5 [Make the shipped product and engines Cantonese-first](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/pull/5) merged by squash as `a1bf77d1e243b5c194d1cf3a6a0bf7637fd560c7`.
- One standalone commit `59ae8f628d7b2a6370586373cad8eba23e12cabc` added the Cantonese methodology HTML to `main` while synchronizing the feature branch. The same file content was synchronized into PR #5 before merge; the resulting merge is clean and the full feature branch passed CI. No history rewrite or force-push was used.
- PR #4 was closed as superseded after its useful Cantonese design/accessibility changes were ported into PR #5. Its branch `feat/cantonese-first-homepage-2026-12-18` was left untouched. Other research/benchmark branches were preserved.

### Exact verification evidence

- PR Quality CI run [50403970226](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50403970226): **5/5 jobs passed**. This includes Python 3.10–3.13, clean Cantonese wheel and sdist install, Python tests, JavaScript/integration tests, Cantonese Jyutping/IPA adapters, LSHK 60-rime reference matrix, IPA-first Ukrainian proposal, full-text converter, benchmark protocol/corpus guardrails, production build/release checks and browser regression.
- Browser regression: **31 passed**. Active Playwright tests now cover Cantonese routes only; archived Mandarin browser tests are outside `tests/browser/`.
- Post-merge Quality CI run [50404468201](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50404468201): **5/5 jobs passed** on the merge commit.
- Research benchmark run [50404468251](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50404468251): **3/3 jobs passed**. This is smoke/protocol evidence, not a Cantonese accuracy score.
- GitHub Pages deployment [50404468242](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50404468242): **2/2 jobs passed**, deployed `a1bf77d1e243b5c194d1cf3a6a0bf7637fd560c7` to [the public site](https://clippyfirst.github.io/Cantonese-Ukrainian-Phonetic-System/).
- Visual evidence artifact `redesign-visual-qa` (artifact `17273192799` from run `50403970226`) contains 15 screenshots: desktop 1280 px and 320/360/390/430 px for the converter and methodology. Screenshots were inspected. This found and led to a fix for the methodology resource-link overflow at 320 px and removed its remaining Mandarin navigation link. The final browser run passed after the fix.
- Direct live-page inspection through the available web viewer was unavailable, so the live HTTP rendering was not independently inspected. Pages deployment and CI-generated screenshots are verified; keep manual live-site QA as an explicit remaining item rather than claiming it was performed.

### Final task ledger

| Workstream | Status | Evidence / remaining acceptance |
|---|---|---|
| Cantonese-first public UI and methodology | DONE_VERIFIED | Root, compatibility and methodology pages are Cantonese-only; 31 browser tests and 15 responsive screenshots. |
| Production browser bundle | DONE_VERIFIED | Vite ships only `index.html`, `cantonese.html`, `cantonese-methodology.html`; release checker rejects Mandarin pages/runtime. |
| JavaScript engine | DONE_VERIFIED | ToJyutping → Jyutping structure → typed IPA → IPA-keyed Ukrainian proposal; adapter and full-text tests pass. |
| Python engine/package/CLI | DONE_VERIFIED | Wheel/sdist include only `cantonese_ukrainian` and `cantonese-ukrainian`; no Pypinyin dependency or Mandarin CLI; clean install and Python 3.10–3.13 tests pass. |
| Active browser test scope | DONE_VERIFIED | Playwright directory is Cantonese-only; Mandarin suites are archived under `tests/legacy-mandarin-browser/`. |
| Docs and operational registers | DONE_VERIFIED | Current README, architecture, requirements, design system, QA, release checklist, roadmap and handoff are Cantonese-scoped. |
| Deployment | DONE_VERIFIED | Pages build and deploy 2/2 for merge SHA. |
| YUE-011 ToJyutping trie provenance/reproducibility | PARTIAL | Complete trie source inventory and byte-identical rebuild still required. |
| YUE-012 experimental IPA-first pipeline | DONE_VERIFIED | Experimental implementation and typed adapter boundary; not a claim of phonetic accuracy. |
| YUE-013 benchmark protocol | DONE_VERIFIED | Protocol/scorer guardrails pass; no independent gold corpus or accuracy score exists. |
| YUE-014 Ukrainian practical spelling | PARTIAL | Independent Cantonese phonetic and Ukrainian orthographic review plus native-reader evaluation remain. |
| YUE-015 JS/Python parity | PARTIAL | Shared NOT_GOLD smoke fixtures pass; full-dictionary and broad corpus parity remain unverified. |
| YUE-016 segmentation/prosody | PARTIAL | Licensed lexical segmentation, source-offset parity, tone sandhi and sentence prosody remain. |
| YUE-017 independent IPA gold | BLOCKED | Requires rights-cleared Cantonese speech/text, two qualified independent annotators, adjudication and leakage-safe splits. |
| YUE-018 validated release acceptance | BLOCKED | Deployment is done; linguistic gold, specialist/native review, trie reproducibility and manual live-site QA are still missing. |

**Final classification:** engineering-verified and deployed Cantonese research prototype. **Not a linguistically validated or release-ready transcription standard.** No accuracy score or unsupported pronunciation claim is authorized.


## Ukrainian adapter philological correction — 2026-12-19

A follow-up implementation branch fix/ukrainian-orthographic-adapter-2026-12-19 adds a syllable-local Ukrainian orthographic stage to the IPA-first adapter and repairs rime spellings that dropped a vowel nucleus. See [the philological review](../../CANTONESE-UKRAINIAN-PHILOLOGICAL-REVIEW-2026-12-19.md).

- /j/ + supported vowel sequences now use Ukrainian я/є/ї/ю at syllable onset, grounded in Ukrainian Orthography (2019), §§ 3–4. The rule is explicitly syllable-local; it is not a full word-context orthography engine.
- /uy/, /ɵy/, /ɔy/ now preserve their initial vowel as уй/ий/ой; rounded-vowel outputs remain REVIEW_REQUIRED.
- JavaScript and Python implementations and tests were updated in parallel.
- Aspiration uses the owner-selected ASCII apostrophe (п'/т'/к'/ц'/кв'); the marker decision is fixed, while reader-usability testing remains open. /ŋ/ and labialization still require specialist/native-reader evaluation. The draft shared foreign-target policy in Ukrainian-Phonetic-Inventory PR #11 is not treated as merged policy.
- Exact-head Quality CI [50467327844](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50467327844) passed 5/5 jobs on 716ee172adf2b8cd3a6ef061e6e2d7795f87e1e9, including Python 3.10–3.13, JS/integration, the 60-rime matrix, wheel/sdist, production build/release checks and 31 browser tests. Software implementation is DONE_VERIFIED; linguistic/native-reader acceptance remains PARTIAL/BLOCKED.

| Subtask | Status | Acceptance |
|---|---|---|
| Syllable-initial /j/ orthography | PARTIAL | Exact-head JS/Python CI and runtime parity |
| Preserve nuclei in uy/ɵy/ɔy | PARTIAL | Exact-head rime matrix and parity tests |
| Aspiration marker | DONE_VERIFIED as project decision; usability PARTIAL | ASCII apostrophe implemented in JS/Python data and regression tests; controlled native-reader evaluation remains. /ŋ/, /kʷ/, /w/ stay REVIEW_REQUIRED |
| Overall YUE-014 Ukrainian adaptation | PARTIAL | Independent Cantonese phonetic + Ukrainian orthographic review and reader validation |

The project remains an engineering-verified research prototype, not a linguistically validated or release-ready transcription standard.


### CI incident and correction for the Ukrainian adapter branch

- PR Quality run 50467118017 on earlier head 878bffc82ac99b4afe92e69fe25c6d0eef9f084d failed in Python tests (21 passed, 1 failed per Python 3.10 job). The failure was a stale generated package copy of ukrainian-rime-proposal.json: the runtime loaded the Python package copy, while the updated expectations and canonical JSON had the corrected uy/ɵy/ɔy forms.
- The canonical JSON was copied to python/src/cantonese_ukrainian/data/ukrainian-rime-proposal.json in commit 66541dc9d746725d075829a11f43591c9b0c6c77. This is the same copy operation performed by scripts/generate-mappings.mjs.
- Intermediate runs were canceled as newer commits were pushed. Final exact-head run 50467327844 passed all 5 jobs on commit 716ee172adf2b8cd3a6ef061e6e2d7795f87e1e9. It includes all code/data/tests and the full browser regression (31/31).


The follow-up also downgraded the /kʷ/ → кв and /w/ → в onset rows to REVIEW_REQUIRED. Their IPA keys and output candidates remain intact, but Ukrainian в is /ʋ/ and cannot be assumed to reproduce Cantonese [w] identically in every environment. Canonical and Python package onset JSON files are synchronized; regression tests guard both statuses.


## Owner decision: aspiration marker — 2026-12-19

The project owner has selected the ASCII apostrophe `'` as the sole practical-orthography marker for Cantonese aspiration. Use `п'`, `т'`, `к'`, `ц'` and `кв'` for the corresponding aspirated onset proposals. The marker is not the Ukrainian letter `х`: do not use `х` in place of the apostrophe in aspirated outputs. Ukrainian `х` remains a genuine segmental mapping for IPA /x/ only. This is a project-level orthographic convention; its reader usability still requires empirical evaluation, but the choice of marker itself is no longer open.


## Final Ukrainian adapter status — 2026-12-19

PR #9 is merged into `main` (merge commit `c699ee01e03d8546690530e9cb77ba52ee9bccd7`). The current documentation closeout is on `main` at `5a74831286b6aa7f9fa0f8261caa7dc5dc51d108`. The owner-selected ASCII apostrophe is implemented for every aspirated onset in the adapter table: /pʰ/ → `п'`, /tʰ/ → `т'`, /kʰ/ → `к'`, /tsʰ/ → `ц'`, /kʷʰ/ → `кв'`; /x/ remains `х`. Canonical and Python package JSON data are synchronized. Exact implementation-head Quality CI 50486042542 passed 5/5 jobs, and GitHub Pages deployment 50486537113 succeeded at https://clippyfirst.github.io/Cantonese-Ukrainian-Phonetic-System/ . Benchmark runner 50486537115 completed 3/3 jobs. The post-merge Quality run 50486537154 was cancelled and is not counted. Reader-usability and the other documented phonological/research questions remain open; this is not a release-ready linguistic standard.

## Cantonese UI/UX redesign — 2026-12-19

PR #11 was merged into `main` as `722b3a40cb2ff5c1cdb56449ce46679063924df0`. The redesign gives the converter a Hong Kong harbour/ferry identity with a jade, vermilion and warm-paper palette; clarifies the input → Jyutping → IPA → Ukrainian sequence; uses explicit conversion; hides stale output and empty issue states; and moves secondary diagnostics and caveats into progressive disclosures. The methodology route shares the visual system while remaining single-column. The Jyutping, IPA and Ukrainian engine contracts and mappings were not changed.

**Verification:** exact PR-head Quality CI run `50489222320` passed 5/5 jobs; the Playwright browser regression passed 31/31. Screenshot artifact `17310351712` was inspected at 320, 360, 390, 430 and 1280px for the converter and methodology route. GitHub Pages build/deploy run `50489456320` succeeded for the merge commit. The live converter and methodology routes returned HTTP 200; live metadata, headings, harbour SVG and content structure were checked. A pixel-level screenshot of the live URL could not be downloaded from the capture provider, so visual pixel review is based on the exact-head CI screenshots, with live content separately verified.

**Remaining optional QA:** no blocking UI implementation or automated checks remain. Physical-device and NVDA/VoiceOver/TalkBack review were not performed; methodology-page 200% text zoom was not separately automated. This UI change does not alter the repository's linguistic research status: the project remains an engineering-verified research prototype, not a linguistically validated or release-ready transcription standard.


## Follow-up — anti-AI-slop refinement (2026-12-19)

- PR #13: `design: remove generic AI-slop patterns from Cantonese UI` (final head `7bc41e0c796fe9f49bf9963a162d131f6c8973ca`).
- Changes: added project-local anti-AI-slop skill and source attribution; simplified the converter and methodology page into a restrained editorial workbench; preserved all conversion and linguistic behavior.
- Quality CI run `50492517412`: success, 5/5 jobs. Browser visual evidence artifact `17311911249`: screenshots at 320/360/390/430/1280 px for converter empty/results and methodology; inspected mobile and desktop captures.
- PR #13 was merged; main is `c582c3fd44947560516fe148dd242790c2aa87dd`. Final Quality CI `50493014546`, GitHub Pages deployment `50493014525`, and research benchmark run `50493014556` all succeeded. Live converter returned HTTP 200 after deployment.
- Remaining manual QA: physical devices and screen-reader sessions; these are not claimed as completed.


## Public content and editorial pass — 2026-12-19

A dedicated content pass follows the anti-AI-slop visual refinement. The project now has a reusable `.agents/skills/cantonese-content/SKILL.md` and a reference entry in `docs/THIRD_PARTY_SKILLS.md`.

- Homepage copy now identifies the input and the three outputs without promotional filler.
- Methodology copy explains Hong Kong Cantonese, Jyutping, broad IPA and Ukrainian practical transcription in reader-facing Ukrainian. It preserves the experimental status, lack of independently verified IPA reference corpus, syllable-vs-word segmentation limit and unmodeled tone sandhi.
- README terminology now consistently calls the Ukrainian output experimental practical transcription.
- Added copy/terminology regression tests; CI verification is pending at this handoff revision.
- Scope is content and documentation only. No phonetic engine, IPA data or conversion behavior changed.


## Content skill and public copy handoff — 2026-12-19

- PR #15: `content: refine Cantonese copy and methodology for clarity`.
- Added original project skill `.agents/skills/cantonese-content/SKILL.md` and registered it in `docs/THIRD_PARTY_SKILLS.md`.
- Updated `index.html`, `cantonese.html`, `cantonese-methodology.html`, and README terminology; converter aliases now stay synchronized.
- Added `tests/cantonese-content.test.mjs`; updated methodology and browser tests for current labels/headings.
- Final PR-head Quality CI `50510004705`: all 5 jobs passed; JS tests 70/70, browser 35/35, Python 3.10–3.13 matrix passed, targeted 7/7 and 8/8.
- Screenshot artifact `17318273264` reviewed at mobile widths 320/360/390/430 and desktop 1280.
- Scope was editorial, documentation and tests only. No engine or linguistic mapping changes.
- The Ukrainian practical transcription remains experimental and not release-ready as a standard.


## Final main-branch and deployment verification — 2026-12-19

- PR #15 was squash-merged. Resulting implementation merge commit on `main`: `32d81c98476419b86c30a97e43632faaf6b9e4c7`.
- Final-main Quality CI run `50510415839`: success, all 5 jobs. JavaScript tests 70/70; targeted test suites 7/7 and 8/8; browser regression 35/35; Python 3.10–3.13 matrix passed.
- GitHub Pages deployment run `50510415832`: success on the final-main commit.
- Research benchmark runner `50510415847`: success.
- Live verification after deployment: converter and methodology URLs both returned HTTP 200 and exposed the updated Ukrainian copy, headings and terminology.
- Final-main screenshot artifact: `17319020887`; the corresponding PR-head visual artifact was manually inspected at 320/360/390/430/1280 px.
- No open pull requests remained after PR #15 merge at this verification point.


## Public content editorial-quality pass — 2026-12-19

- Dedicated branch: `content/editorial-quality-pass-2026-12-19`, based on `bdf528b5d68d7d97de0e63906337a1769c3bcac8`.
- Reused the existing Cantonese content skill and anti-AI-slop skill; refined the content skill with the owner-selected ASCII apostrophe convention, Jyutping romanization terminology, engine-candidate caution and localized technical labels.
- Rewrote `docs/USER-GUIDE.md` around the reader's tasks and accurately explained Jyutping, broad IPA, experimental Ukrainian transcription, aspiration apostrophe, unresolved mappings, syllable spacing, tone-sandhi limits and privacy.
- Localized source-offset table headings in `index.html` and `cantonese.html`; clarified alternative readings and Ukrainian output. Kept the compatibility page synchronized with the homepage.
- Reconciled the README opening status and product summary into Ukrainian; retained English in deeper engineering material where appropriate.
- Added content regression coverage for the user guide, apostrophe decision and technical labels. Exact-head CI and Pages deployment are pending PR review.
- Audit and status ledger: [Public content and editorial audit](./CANTONESE-CONTENT-EDITORIAL-AUDIT-2026-12-19.md).
- No engine, IPA, mapping, benchmark or conversion behavior changes. Linguistic expert review and reader evaluation remain separate blockers; this editorial pass does not certify transcription accuracy.


## Public content editorial pass — final verification

- PR #17 merged by squash to `main` as `f6104f4e67fc113166232ce6a46df75a66b2cb6d`.
- Exact PR-head Quality CI `50524116344` passed 5/5 jobs, including Python 3.10–3.13, JavaScript tests and 35 browser regressions. Final-main Quality CI `50524378198` passed 5/5 jobs.
- GitHub Pages deployment `50524378199` and research benchmark runner `50524378235` succeeded on the final main commit.
- The first PR CI run failed only because a newly written assertion expected different grammar for the word “сандхі”; corrected the assertion and reran the complete suite successfully. This was a test expectation defect, not a product defect.
- Public content audit: [Cantonese content editorial audit](./CANTONESE-CONTENT-EDITORIAL-AUDIT-2026-12-19.md). The audit's guide, labels, README and skill-refinement tasks are DONE_VERIFIED.
- Remaining linguistic validation (independent Cantonese IPA gold, specialist Ukrainian phonology/orthography review and native-reader evaluation) remains separate and BLOCKED/PARTIAL; editorial clarity does not validate the transcription itself.

 
## Full public-surface editorial follow-up — 2026-12-19

- Dedicated branch: `content/full-public-surface-editorial-pass-2026-12-19`, based on `2164197319aed62af1784f940ac5b7a7741a3e5a`.
- The earlier content audit deferred legacy Mandarin pages. This follow-up closes that editorial scope item by visibly marking `mandarin.html` and `methodology.html` as archived Mandarin/Pǔtōnghuà material, adding `noindex,follow` metadata and directing readers to the active Cantonese converter. Their historical runtime and transcription data were not revalidated.
- Added a user-facing README entry-point section (converter, guide, methodology, documentation index); corrected the documentation index label for the Ukrainian practical transcription rules.
- Fixed literal escaped-newline formatting in `.agents/skills/cantonese-content/SKILL.md` and extended the skill to require a full public-surface review, including aliases, docs and legacy pages.
- Added tests covering archived-page status/metadata/navigation, README and docs index entry points, and skill Markdown integrity.
- Changed files: `.agents/skills/cantonese-content/SKILL.md`, `README.md`, `docs/INDEX.md`, `mandarin.html`, `methodology.html`, `tests/cantonese-content.test.mjs`, this audit and this handoff.
- No phonetic engine, IPA, Ukrainian adapter, data, benchmark or conversion behavior changed.
- Status at handoff authoring: implementation present; exact-branch Quality CI, browser tests and Pages deployment must pass before DONE_VERIFIED. Do not infer acceptance from test presence.
- Acceptance boundary remains unchanged: the site is an engineering-verified research prototype, not a linguistically validated or release-ready transcription standard.

 
### Full public-surface pass — final verification

- PR #19 exact head `506953833a24a7b022d134f8e506de630d7eb4c2`; Quality CI run `50526234320` succeeded **5/5 jobs**.
- Python 3.10, 3.11, 3.12 and 3.13 package checks passed; JS/integration tests passed (including all 10 content assertions); browser regression passed **35/35**; build, generated-data determinism, release checks and benchmark protocol guardrails passed.
- Screenshot artifact `17325570737` was generated. Physical-device and screen-reader testing were not performed.
- The initial run `50526115951` failed on an over-specific test assertion, not on product copy; the assertion was corrected and the complete exact-head workflow rerun successfully.
- Editorial work in PR #19 is **DONE_VERIFIED**. The repository remains an engineering-verified research prototype, not a linguistically validated or release-ready transcription standard.


## Editorial closeout — post-merge verification

- PR #19, `content: audit and clarify every public product surface`, was squash-merged to `main` as `28f5cffe3fe576c2a89d30b2e549a80e3bbdc505`.
- Exact final PR-head Quality CI run `50526551671`: success, 5/5 jobs. Post-merge Quality CI `50526806485`: success, 5/5 jobs.
- GitHub Pages deployment `50526806535`: success on the merge commit. Research benchmark runner `50526806549`: success as a workflow/protocol smoke check only.
- Visual screenshot artifact `17325570737` was generated from the exact PR head; browser regression passed 35/35. No physical-device or screen-reader testing is claimed.
- PR #19 branch: `content/full-public-surface-editorial-pass-2026-12-19`; exact tested head before merge: `11130c476d43f9c7c797208ba38b7f4bcd28fd51`.
- Starting main: `2164197319aed62af1784f940ac5b7a7741a3e5a`. Editorial merge commit: `28f5cffe3fe576c2a89d30b2e549a80e3bbdc505`.
- All feasible editorial tasks in this pass are DONE_VERIFIED. No open PRs remained at closeout.
- Remaining blockers are linguistic, not editorial: independent IPA reference data and expert adjudication, full Cantonese/Ukrainian specialist review, and native-reader evaluation. This repository remains an engineering-verified research prototype, not a linguistically validated or release-ready transcription standard.


## Documentary linguistic evidence cross-check — 2026-12-19

A focused source/code comparison is recorded in [Cantonese → Ukrainian linguistic evidence cross-check](./CANTONESE-UKRAINIAN-LINGUISTIC-EVIDENCE-CROSSCHECK-2026-12-19.md). This is a documentary review, not an independent specialist sign-off.

- The JavaScript and Python Jyutping-to-IPA adapters follow the pinned PyCantonese 5.0.0 mapping (Matthews & Yip 2011: 461–463), including conditioned [ɪ]/[ʊ], the six tone contours, unreleased stop codas and syllabic nasals.
- The audit records an important transcription-level distinction: the Jyutping.org reference explicitly labels its IPA as phonemic and shows [e]/[o] in conditioned finals, while PyCantonese uses [ɪ]/[ʊ]. The current project intentionally follows the pinned PyCantonese convention; this must not be misrepresented as a literal reproduction of the LSHK phonemic table. Qualified Cantonese review is still needed to adjudicate the target convention.
- Context-conditioned palatalized affricate variants are not generated by the broad adapter. This is a documented scope limit, not a confirmed code defect.
- No runtime mappings, data rows or benchmark scores changed in this pass.

### Updated task ledger

| ID | Status | Acceptance evidence still required |
|---|---|---|
| YUE-014 — Ukrainian practical spelling | PARTIAL / external review blocked | Documentary cross-check is recorded; qualified Cantonese and Ukrainian specialists plus native-reader evaluation remain necessary. |
| YUE-017 — Independent IPA gold | BLOCKED | Rights-cleared speech/text, two qualified independent annotators, adjudication, explicit convention and leakage-safe splits. |
| YUE-019 — Documentary source/code cross-check | DONE_VERIFIED (documentary scope only) | Source comparison and adapter traceability recorded in the linked audit; does not establish phonetic accuracy or expert acceptance. |

The project remains an engineering-verified research prototype, not a linguistically validated release. The next genuine blocker is access to qualified independent reviewers and rights-cleared annotation evidence; another automated code pass cannot substitute for them.


The related private [Ukrainian-Phonetic-Inventory PR #11](https://github.com/ClippyFirst/Ukrainian-Phonetic-Inventory/pull/11) was also inspected as a comparator. It remains open/Draft and its last reported CI attempt did not create job steps; it is not merged or CI-verified. Its proposed shared conventions (/h/→г as approximation, /x/→х, /ɡ/→ґ, /t͡s/→ц, /t͡ʃ/→ч, aspiration apostrophe) are consistent with several existing Cantonese project decisions, but they do not validate Cantonese-specific outputs or unresolved /ŋ/, rounded-vowel and labialization mappings. No changes were made to that separate repository.


## Reader-first public content refinement — 2026-12-19

- Dedicated branch: `content/reader-first-copy-clarity-ci-retry-2026-12-19`, based on main `5808256107a7e2ebb163dfe339550634e39029bb`.
- PR #23: [content: clarify the Cantonese converter for first-time readers](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/pull/23).
- Reused the existing `cantonese-content` and `anti-ai-slop` skills; no duplicate skill was created.
- Added a first-party `cantonese-guide.html` page and registered it as a Vite multi-page build entry. The converter now links directly to it.
- Clarified that the service transcribes pronunciation rather than translating meaning, that processing is local, and that Jyutping romanization, the selected broad IPA convention and Ukrainian practical transcription are separate layers.
- Methodology/user guide now identify the project's PyCantonese 5.0.0 IPA convention without mislabelling it as an official LSHK IPA table.
- No phonetic engine, mappings, datasets or conversion behavior changed.
- Final verification: exact-head Quality CI, post-merge Quality CI and GitHub Pages deployment all completed successfully; see the final completion record below.
- Linguistic expert review and native-reader evaluation remain separate external blockers; this editorial pass does not change research-prototype status.


## Final completion and deployment — 2026-12-19

- Starting main commit: `5808256107a7e2ebb163dfe339550634e39029bb`.
- Dedicated implementation branch: `content/reader-first-copy-clarity-ci-retry-2026-12-19`.
- PR #23 merged by squash: [content: clarify the Cantonese converter for first-time readers](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/pull/23).
- Final merge commit on main: `6b5833547aadc03fa7852cf6f961662945324e57`.
- Exact-head PR Quality CI run #395 (`50544879844`): success, all five jobs.
- Post-merge Quality CI run #396 (`50545165297`): success, all five jobs.
- GitHub Pages deploy run #31 (`50545165313`): success. The first-party guide is published at https://clippyfirst.github.io/Cantonese-Ukrainian-Phonetic-System/cantonese-guide.html.
- Research benchmark runner #12 (`50545165392`): success.
- Verified evidence: 81/81 JavaScript/content tests, 39/39 browser regressions, Python package matrix 3.10–3.13, full 60-rime LSHK/IPA matrix, IPA-first Ukrainian adapter tests, full-text converter tests, benchmark protocol and scoring guards, production build, generated-data determinism and release checks.
- Direct HTTP retrieval via the available web viewer could not be completed. The Pages build and deploy workflow itself succeeded; do not overstate the independent HTTP check.
- The editorial task ledger is DONE_VERIFIED for user-facing content, guide routing, documentation alignment and deployment. No phonetic engine, IPA mapping, Ukrainian mapping, corpus or conversion behavior was changed.
- Remaining blockers are linguistic, not editorial: independent Cantonese phonetic review, Ukrainian phonetic/orthographic review, rights-cleared IPA gold evidence and native-reader evaluation. The product remains an experimental research prototype, not a linguistically validated release.
