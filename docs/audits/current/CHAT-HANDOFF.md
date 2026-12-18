# Актуальна передача контексту — Chinese for Ukrainians

**Оновлено:** 2026-11-08, repository structure and Python engine design handoff.  
**Репозиторій:** https://github.com/ClippyFirst/chinese-for-ukrainians  
**Master register:** [MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md](./MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md)  
**Документація:** [індекс](../../INDEX.md)

## Поточний стан

- Базова гілка перед цією роботою: main, SHA `36cb27b3fd4b46b37ed1735269f5ebb3a7b28cc4`.
- Гілка цієї зміни: `chore/repository-hygiene-docs-2026-10-23`. Зміни не вносяться безпосередньо в main.
- PR #32 — [узгодження header на конвертері та методології](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/32) — merged у main commit `1bc06c5de6984880e8bbd3167f0d0e67b003bb3d`; browser CI пройшов після виправлення keyboard-focus тесту.
- PR #5 — closed as superseded (2026-10-23), не злитий. Його index.html прибирає IPA-вихід і посилання на методологію; гілку збережено для довідки.
- Продукт залишається **public beta / research preview**. Успішний CI не доводить фонетичної правильності кожного запису або очищення прав на всі джерела.

## Архітектурні факти

- CSV zh-in-ua.csv — канонічне джерело трьох українських систем; src/generated/transcription-map.js — генерований файл, його не видаляти й не редагувати вручну.
- IPA-first адаптер реалізовано в гілці PR #34: кожен resolved token несе сегментний IPA-ключ; три українські карти індексуються за IPA та зберігають provenance CSV. Колізії кидають помилку, а чотири непідтримані форми не отримують Pinyin-fallback. Чекаємо CI на точному HEAD перед злиттям.
- Три українські системи незалежні. Не заповнювати пропуски між ними.
- Датовані IPA audits, UW differential, source ledger і research/ipa-acoustic — дослідницькі докази/інструменти, а не зайві артефакти лише через те, що вони не є runtime-модулями.
- docs/USER-GUIDE.md — єдиний канонічний посібник користувача; дубльований docs/USAGE.md вилучено. Design QA перенесено в docs/audits/current/DESIGN-QA-2026-10-22.md.

## Команди

Потрібен Node.js >= 22.12.0.

~~~bash
npm ci
npm run validate:data
npm test
npm run build
git diff --exit-code -- src/generated/transcription-map.js
npm run check:release
npm run benchmark
npx playwright install
npm run test:browser
~~~

У цьому середовищі немає незалежного локального clone/runtime, тому локальне виконання npm-команд не заявляється. Для змін у репозиторії потрібен успішний Quality workflow на точному PR HEAD; історичні run-и не замінюють його.

## Реальні залишкові блокери

1. **IPA-first architecture:** спроєктувати й протестувати справжній IPA adapter boundary, не змінюючи мовні рішення без джерел.
2. **Права на дані:** пройти source-by-source умови використання; MIT LICENSE не поширюється автоматично на всі сторонні матеріали.
3. **Ручний QA:** screen reader/assistive technology, фізичне озвучення та реальні clipboard permissions.
4. **Корпус невизначених форм:** додати стабільну fixture лише на основі перевіреного прикладу.
5. **Citation metadata:** не вигадувати автора, ORCID чи DOI.
6. **CI:** перевірити workflow саме для цього PR і звірити фінальний SHA.

## Дії після цього PR

1. Перевірити лінки README → docs/INDEX → canonical docs, відсутність посилань на видалений docs/USAGE.md та коректність переміщеного Design QA.
2. Дочекатися зеленого Quality workflow на точному HEAD.
3. Злити лише цей ізольований cleanup PR після успішної перевірки; не зливати PR #5 автоматично.
4. Окремо вирішувати архітектурний IPA-first refactor і source rights, не маскувати їх документацією.


## IPA adapter continuation — 2026-10-23

The new [IPA adapter readiness gate](../../IPA-ADAPTER-READINESS.md) records the required sequence before a runtime migration. The current implementation still emits IPA and Ukrainian systems as parallel outputs; do not call it IPA-first. First inspect collisions between current broad-IPA keys and source CSV rows, then adjudicate them from primary sources before changing output generation. No phonetic mapping was changed in this branch.


The branch now includes `scripts/audit-ipa-adapter-readiness.mjs` and `tests/ipa-adapter-readiness.test.mjs`. The audit groups the current CSV aliases by broad IPA output and reports unsupported keys and collisions with divergent Ukrainian values. The test is picked up by the existing recursive test runner. The audit has not yet been run in a live repository runtime in this session; CI on the updated head is the evidence gate.


## Lockfile status recheck — 2026-10-23

The current `main:package-lock.json` is populated (27,197 characters, lockfileVersion 3, with root dependencies and package entries). The older master-register note that the lockfile contains an empty `packages` object is stale for the inspected current tree and must not be repeated as a current blocker. Exact clean-install reproducibility still requires the CI `npm ci` step to pass on the candidate SHA.


## IPA inventory audit result — 2026-10-23

Quality run [#40010328912](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40010328912) passed on commit `108f059a3903079557a4c8182164e49d4bd3208e`: 68 tests passed, zero failed. The new inventory audit found 421 CSV aliases, 417 mapped by the current broad-IPA function, 4 unsupported, and zero IPA-key collision groups under that function. This result establishes a deterministic inventory property only; it does not prove that every IPA value or Ukrainian transcription is linguistically correct. The audit subsequently identified the exact four keys below.


## IPA-first adapter implementation — 2026-10-23

PR #34: https://github.com/ClippyFirst/chinese-for-ukrainians/pull/34. Runtime changes are isolated in `src/data/ipa-transcription.js`, `src/app/pronunciation.js`, `src/app/transcribe.js` and `src/main.js`. The canonical CSV remains Pinyin-keyed source data; the runtime adapters use segmental IPA keys and preserve source row/key provenance. Missing system cells remain missing. Unsupported IPA keys are unresolved instead of falling back to Pinyin. PR #34 merged as `21b3e440fa8631a82273802f1880e31c9e8f7135`. Quality run #40012228389 passed 72 tests and all configured gates on the code-identical PR head; main's exact-SHA Quality run #40012724723 is completed successfully on the exact main SHA in Quality run #40012724723, including browser regression tests.


Edge-form scope decision (branch `fix/mandarin-edge-form-scope-2026-10-23`): `ê` maps to `ɛ`, supported by the open-content Mandarin reference's interjectional entry; `yo` maps to `jɔ` under an explicit broad-IPA project convention for an attested exceptional interjection. `hm` and `hng` stay deliberately unsupported: spelling/interjection attestation is not enough to determine exact IPA. New regression tests assert all four decisions, including unresolved behavior for `hm`/`hng`. This is not complete until CI and the inventory audit pass on the branch.


## Current main after IPA adapter merge

- Main SHA: `21b3e440fa8631a82273802f1880e31c9e8f7135`.
- PR #32 shared header: merged and Pages deployment succeeded.
- PR #33 repository hygiene, documentation consolidation and IPA inventory audit: merged; Pages deployment succeeded.
- PR #34 IPA-keyed Ukrainian adapters: merged; the adapter now consumes segmental IPA and preserves source provenance. Two consonant-only interjection spellings (`hm`, `hng`) remain intentionally unresolved by design; `ê` and `yo` now have explicit broad-IPA rules, subject to CI verification.
- Current main Quality and Pages runs: Quality `40012724723`, Pages `40012724825`; verify both final conclusions before marking the release candidate complete.


## IPA marginal interjection closeout — 2026-10-23

PR #38 merged to `main` as `fba393964757459df4bd6d7c435fe7b99c8b9286`. Quality run [#40019246182](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40019246182) passed on tested head `bc3d3088f3ef4158b9159a48fb6e80e219b4cc7a`. The regression suite now requires 421 aliases, exactly two unsupported keys (`hm`, `hng`), and zero IPA-key collisions. `ê → ɛ` is based on a source explicitly giving [ɛ] for certain interjections; `yo → jɔ` is an explicitly declared broad-IPA project convention for an attested exceptional interjection. `hm` and `hng` remain deliberately unresolved rather than guessed. This is a bounded implementation closeout, not proof of narrow phonetics or completion of source-image verification, licensing, or device QA.


## Cross-engine benchmark handoff — 2026-10-24

Working branch: `research/cross-engine-benchmark-2026-10-24`.

- Benchmark protocol and candidate inventory: `docs/audits/current/CROSS-ENGINE-BENCHMARK-2026-10-24.md`.
- Corpus schema: `docs/audits/current/CROSS-ENGINE-BENCHMARK-CORPUS-SCHEMA-2026-10-24.csv`. The included example is schema illustration only, marked `NOT_GOLD`; exclude it from all scoring.
- Key architecture fact: Pinyin G2P, broad IPA, and Ukrainian transcription are separate evaluation targets. The Ukrainian columns are source-specific and currently keyed by segmental IPA in the runtime adapter; do not merge their scores.
- Candidates: pinned current `pinyin-pro`; g2pW; g2pM; g2pC; pinyin-to-ipa. `pinyin2ipa` needs contract verification before treating it as a true IPA-output competitor. MFA is an auxiliary dictionary/alignment resource, not a direct converter replacement.
- Status: source discovery and protocol are documented; actual head-to-head model runs are NOT completed. The available session could inspect/update GitHub files but did not have a local shell/runtime to install external models, run them, and collect reproducible timing/memory/output artifacts. Do not report comparative accuracy or a winner.
- Next real acceptance gates: create an independently source-backed held-out corpus; run each pinned model on identical inputs; store raw predictions and environment manifest; separately evaluate IPA convention differences; independently collate Ukrainian source rows and rights; run the project CI on the exact resulting PR head.


## Continuation update — 2026-10-25, cross-engine benchmark guardrails and mobile table access

- PR [#42](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/42) merged at `7067a2ab88b032307db628d4f153f3b2807d6145`: documented a fair layered Mandarin benchmark contract, corpus schema, and the separation of Pinyin, broad IPA, and each Ukrainian-target method. This does not provide empirical accuracy evidence.
- PR [#44](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/44) merged at `d1e94e0e7d6dd6c4be8344e5a7376b16ddba449d`: added the isolated research-benchmark workflow, structural corpus validator, and validator tests; wired the validator regression and structural checks into the existing Quality workflow. Exact-head Quality run [40194934010](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40194934010) passed unit/integration tests, the new validator regression tests, corpus validation, acoustic input guards, production build, deterministic mapping check, conversion smoke benchmark, release checks, and browser regression tests.
- PR [#46](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/46) merged at `58cd2f1dba754172c4e8561d2afe6564516f6440`: made the methodology comparison tables accessible at 320/360/390/430px and added keyboard-scroll Playwright coverage. Exact-head Quality run [40195321277](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40195321277) passed, including browser regression tests.
- The dedicated `research-benchmark.yml` workflow now includes a `main` push trigger for relevant paths. The available connector only surfaced PR-triggered workflow runs, so the post-merge push-run conclusion and its `node-baseline-and-manifest`, `python-candidate-install-contracts`, and `g2pc-documented-example-smoke` artifacts are **NOT VERIFIED in this pass**. Do not mark that separate runner complete until the run and artifacts are inspected. The g2pC job is designed to emit `BLOCKED` rather than fabricate output if its legacy native dependency fails.
- Research boundary unchanged: benchmark corpus example rows are `NOT_GOLD`; no engine ranking or IPA/Ukrainian accuracy claim is made. Independent, source-backed, rights-reviewed held-out IPA and Ukrainian target gold remain the main scientific blocker.


---

## Handoff update — 2026-11-08

**Verified starting main SHA:** `91e94b8dd6826927a8e2588a0010bfc1e0bc00ae`. This update records the state before the documentation commit; the resulting commit SHA and exact-head workflow outcome must be appended once available.

### What is current

- Only `main` is currently listed as a branch; no open PRs were found. No branch merge operation was necessary.
- PR #48 is closed without merge by explicit scope correction; it belongs to separate Khmer/Lao/Burmese/Sinhala repositories. PR #50 is merged into the current main head.
- Quality workflow [41084676837](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/41084676837) passed on exact SHA `91e94b8dd6826927a8e2588a0010bfc1e0bc00ae`, including Node install, JS tests, research validators, acoustic guard tests, build, generated-file drift, conversion benchmark, release checks and Playwright browser tests.
- Local clone is blocked in this execution environment: `git clone https://github.com/ClippyFirst/chinese-for-ukrainians.git` failed with `Could not resolve host: github.com`. No local test command is claimed.
- The populated `package-lock.json` is lockfile v3; older notes describing it as empty are stale.
- The web app's IPA-first architecture is already implemented. The current runtime is not a Python package.

### Python engine scope

The new [Python engine architecture](../../PYTHON-ENGINE-ARCHITECTURE.md), [repository structure guide](../../REPOSITORY-STRUCTURE.md), [design spec](../../superpowers/specs/2026-11-08-python-engine-design.md) and [implementation plan](../../superpowers/plans/2026-11-08-python-engine.md) define the intended package boundary. The proposed import is `zhua`, CLI `chuktrans`, and PyPI distribution name remains provisional pending a live registry check.

Core technical decisions:
- use pypinyin 0.55.0 as the Python G2P adapter, not a new Pinyin dictionary;
- do not claim pypinyin and pinyin-pro produce identical results for every polyphonic word/name;
- preserve the IPA-first adapter contract and port the existing broad-IPA function with parity tests;
- keep root `zh-in-ua.csv` canonical and generate a package-data copy for the wheel;
- do not add OpenCC to the first core dependency set; evaluate `opencc-py` only as an optional extra if a tested use case requires explicit script conversion;
- an offline Python package and wheel now exist; the experimental `cantonese_ukrainian` namespace provides contextual Cantonese text conversion. No PyPI publication has been attempted.

### Next work (historical 2026-11-08 plan; superseded by the 2026-12-18 closeout below)

1. Implement the package and tests from the plan in a Python-enabled local workspace.
2. Generate and verify the package CSV copy; build and inspect sdist/wheel; test clean installation and CLI outside the checkout.
3. Add a Python version matrix to Quality CI and preserve all current JavaScript gates.
4. Confirm PyPI name availability and dependency/data licensing before publication.
5. Continue manual accessibility/device checks and source-data rights review.

Do not mark this project release-ready because the documentation has been completed. The Python package remains TODO, PyPI naming is BLOCKED pending registry evidence, and the web project remains public beta / research preview.


## Final verification — 2026-11-08

- Verified documentation snapshot: `2b8ee41a986b393b7e56b8925fb3c77cc9183049`.
- Quality run [42462895243](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42462895243) passed on that exact SHA, including the full Playwright browser suite.
- GitHub Pages deployment [42462895229](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42462895229) passed on the same SHA.
- Internal Markdown links: 48/48 resolved across README and docs index.
- Local clone and local commands remain unavailable because this runtime cannot resolve `github.com`; do not claim local pytest/npm runs.
- Historical status as of 2026-11-08: the Python engine was designed but not implemented. This was superseded by the later Python package, clean wheel/sdist tests and Python 3.10–3.13 CI; no PyPI publication was attempted.

The current implementation snapshot remains public beta / research preview. Successful CI verifies the existing browser product and repository gates; it does not close linguistic source rights, manual assistive-technology QA, or Python package release readiness.


## Python engine implementation continuation — 2026-11-08

- Working branch: `feat/python-engine-2026-11-08`.
- PR #51: https://github.com/ClippyFirst/chinese-for-ukrainians/pull/51.
- Initial PR head: `f21b01a98af9a3fd0ba0a2522193b5b7e39a8156`; base main: `b5f21c206516c162cbd9413039b7c0b448f8b2d1`.
- Implemented alpha package `zhua`, CLI `chuktrans`, pypinyin 0.55.0 G2P adapter, broad IPA port, three IPA-keyed Ukrainian maps, canonical CSV package data, shared JS/Python golden fixture and wheel/clean-install CI.
- The canonical CSV is copied into the wheel by the generator; do not edit the packaged copy.
- `script="auto"` intentionally reports undetermined in this first alpha; pypinyin accepts both scripts but no full script classifier/normalizer has been ported.
- No local clone/tests/build could run because github.com DNS is unavailable. Quality workflow run #42463805036 was pending/in progress at handoff update; inspect its final exact-head result.
- Do not publish: source-data rights and distribution-name availability remain unverified. pypinyin/pinyin-pro differences beyond the six golden cases remain outside parity claims.


### CI defect and repair note — 2026-11-08

The first Quality run #42463805036 built the wheel and confirmed the CSV is included, but failed on import because the initial Python IPA port incorrectly emitted an initial-only x for unsupported hm/hng, causing IPA map collisions. The implementation was corrected to match the JavaScript rule: if the final has no supported IPA mapping, the complete syllable remains unsupported. The regression suite explicitly checks both forms. A later workflow also inspects the wheel and builds the sdist. The latest PR-head run, not the first failed run, is the acceptance evidence.


## Final Python package handoff — 2026-11-08

- PR #51 merged to main by squash.
- Merge commit: `539720a5b9cebcd5f83a011cf107b65f89ae45d2`.
- Verified source head: `2e94cad9279344726d0bf74b35636e303d81d100`.
- Successful CI run: https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42464642753.
- All 5 jobs passed: full Quality verify plus Python 3.10, 3.11, 3.12 and 3.13. Each Python matrix job reports 10 passed tests.
- Wheel and sdist built. The wheel was installed into a fresh virtual environment and imported from `/tmp`; CLI JSON smoke test passed. Canonical CSV and license notice are included in the archive.
- Shared golden fixture compares Pinyin, broad IPA and the three Ukrainian systems between JavaScript and Python for six curated cases; both suites passed.
- Existing Node/browser, production build, benchmark and release gates passed, including Chromium/WebKit browser regression.
- Downloadable wheel and sdist were exported to the conversation artifacts. SHA-256 values are in the master register.
- Do not publish: CSV source-specific rights and PyPI name availability remain unresolved. `script="auto"` remains undetermined; universal engine parity is not claimed.
- Manual accessibility QA remains a separate TODO.


## Follow-up — script detection and accessibility — 2026-11-08

Branch `feat/script-detection-and-accessibility-2026-11-08` adds shared Simplified/Traditional detection to Python using the pinned `@pinyin-pro/data@1.3.1` map, with `mixed` and `undetermined` states and no source rewriting. The generated JSON is included in the wheel with the upstream ISC notice. The shared JS/Python Pinyin+IPA+three-UA fixture is expanded to 12 cases, including six lexical examples sourced to Han Dian. A new browser accessibility spec checks control names, landmarks, ARIA references, live regions, keyboard actions and 200% text resizing.

CSV ownership was confirmed by the repository owner: their original CSV is included with their authorization; root MIT applies to code and does not force the CSV under MIT. The earlier CSV-rights blocker is therefore closed. The PyPI distribution-name check remains unresolved because the live registry fetch service had no remaining credits; do not infer availability from search results. Manual screen-reader/device checks remain unperformed and must not be marked DONE.


## Final handoff — PR #52 merged and verified (2026-11-08)

PR [#52](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/52) is merged to `main` as `941d4f2c485e8503df7fcd7b1472bab846f90cd8`. Exact tested head: `5fadfcbf8c07b52375e2575b24b16fd8365f8c11`. Quality run [42466148142](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42466148142) passed all five jobs after the Python 3.10 setup job was retried.

- Python: 14 tests pass on 3.10, 3.11, 3.12, 3.13.
- Browser: 61 Playwright tests pass, including new accessibility regression tests.
- Wheel/sdist build, archive inspection, isolated wheel install, import outside checkout and CLI JSON smoke test pass.
- Shared JS/Python golden set has 12 cases, including six Han Dian lexical references. A source-backed pypinyin phrase override handles `銀行`; universal engine parity is not claimed.
- Python `script="auto"` now reports simplified/traditional/mixed/undetermined from the shared character map without rewriting input.
- The CSV is owner-authored and its owner authorizes inclusion. Root MIT remains code scope; the CSV remains owner-controlled. The bundled @pinyin-pro/data character map carries a full ISC notice.
- CI PyPI probe: `chinese-ukrainian-transcription` and `chuktrans` both returned HTTP 404 / no public project JSON. This does not prove either name is claimable; keep final name selection blocked until maintainer decision and final registry check.
- Automated accessibility checks pass; actual screen-reader and physical-device QA remain unperformed.
- Final wheel SHA-256: `5f881ed7c3d2b6175a43cd93f2ad004924938ecb2ba0cae1d4d1f8e93b112dde`.
- Final sdist SHA-256: `9817bb130cf81b649a8111d711c24abf66d92c36b3793b51a7e689efc305cb78`.

The package remains unpublished. The remaining release gates are the owner's final PyPI name choice/name-claimability check and manual assistive-technology/device QA; broader independent linguistic gold-corpus work remains research scope.


## One-pass follow-up — 2026-11-08

PR #55 is merged as `49a5083076edafd71877824b3694bf0fba34f9e2`. The independent Pinyin lexical smoke fixture has 10 Han Dian source-linked entries. Exact Quality run [42488650345](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42488650345) passed on tested head `8ddd4e7cf43409e550552281ed7a6922d75b0eaf`.

A separate benchmark source audit is in `MANDARIN-BENCHMARK-SOURCE-AUDIT-2026-11-08.md`. It identifies CPP, CVTE-Poly and AISHELL-3 as candidates with different evidence and licensing status. No third-party data was copied because exact dataset license/archive conditions were not fully verified. Do not claim G2P accuracy or engine superiority from the 10-case smoke fixture.

Next genuine work: verify AISHELL-3 archive metadata/schema; obtain a license-cleared locked corpus; pin and run competing G2P engines on the same corpus; independently adjudicate IPA and each Ukrainian method; complete manual NVDA/VoiceOver/TalkBack and physical-device QA. Audio is not a mandatory blocker where documentary phonetic evidence suffices.


---

## Cantonese repository handoff correction — 2026-12-17

**Current target:** Hong Kong Cantonese + official LSHK Jyutping. The target output is **one new Ukrainian practical transcription system**, based comparatively (not mechanically) on the owner's supplied Cantonese–Russian practical transcription table.

The inherited three Mandarin output methods (Кірносова, Кірносова—Цісар, НАНУ) are not Cantonese Ukrainian systems. The copied runtime still resolves Mandarin Pinyin and must not be presented as a Cantonese converter. The inherited CSV and generated maps are not Cantonese evidence.

New canonical specification: `docs/CANTONESE-UKRAINIAN-PRACTICAL-TRANSCRIPTION.md`. The Jyutping/IPA token contract was corrected to specify one Ukrainian adapter. README and docs index now state that the repository is a research baseline, not a working Cantonese converter.

Current Ukrainian proposal:
- /ts/ (Jyutping z) → ц, not Russian ч.
- [tɕ]/[tʃ] → ч only when the IPA/context supports it.
- /tsʰ/ (Jyutping c) remains distinct; цх/чх are provisional and require native-reader testing.
- /h/ vs /x/ → proposed г vs х.
- /ŋ/ remains distinct from /n/; нґ is a candidate, not approved.
- дз, дж and ґ are reserved for source-backed /d͡z/, /d͡ʒ/ and /g/. ґ does not represent /ŋ/ or unaspirated /k/.
- /p t k/ are voiceless unaspirated, not voiced /b d g/.
- Vowel length/quality, coda, syllabic nasals and lexical tone remain typed. Tone digits are not Ukrainian stress marks.

Status: mapping proposal PARTIAL; full vowel/rime table TODO; aspiration and /ŋ/ notation REVIEW_REQUIRED; independent Cantonese and Ukrainian expert review BLOCKED; engine benchmark and production adapter TODO. No Cantonese output accuracy or engine benchmark score is claimed.

Latest documentation commits on the working branch include:
- Ukrainian system specification: `9253f369a8d145d8b6d62375ff04fa4fcb797b94`
- corrected token contract: `d8fcdd70b549338a60ce9b02a0d1c00385e3fab1`
- adaptation audit correction: `c99cd393919346075ceab5a5b9e5ffb905a66818`
- README scope correction: `e0636efa70df81911626f00418500b82542d2648`
- documentation index: `e9ec0ea18746707221691ed2415c7cd0bda3d092`
- engine research correction: `fb12e3fe061bb2e7bbeeab91d9869ffefcb9a39a`

These are sequential commits on `chore/mirror-chinese-base-2026-12-17`; exact final branch head and exact-head CI must be checked before closeout. Do not merge PR #1 or deploy. Next work is a reproducible pinned Jyutping engine spike, followed by an independent Ukrainian vowel/rime and aspiration review.


### Verification boundary after documentation correction

- Quality run [50155969361](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50155969361) completed successfully, all 5 jobs (verify plus Python 3.10–3.13). It is associated with the earlier PR head `492fbe4e394be493e9e6a7eb0e9448f8f5cd703c`, not the current documentation-only head.
- The current branch includes later documentation commits, most recently `7df1a50dd294bfc2d00b0bf5d8e368b08669f350` at the time of this entry. No exact-head run is available. The GitHub integration exposed workflow-run inspection but no workflow-dispatch action; the workflow supports manual dispatch, so exact-head CI remains unverified rather than assumed.
- No local npm, Python, or browser commands were run in this session. Do not claim them as passed.


---

## Executable Cantonese adapter continuation — 2026-12-17

Added a pinned LSHK character-table-derived syllable inventory and an experimental JavaScript Jyutping → IPA adapter.

- LSHK source commit:  dad2dd6d6f02fc51138ecc6818f7b38eba5c2ad3; list.tsv blob: 522f41701dd10c4da08d82923ef7ae40d14b9ffb; derived 2,336 unique Jyutping forms. Attribution/CC BY 4.0: data/cantonese/README.md.
- PyCantonese 5.0.0 IPA reference commit: 3d729c01e53f6056cb1c6c527953837e9a106147; mapping source src/pycantonese/jyutping/ipa.py, documented as based on Matthews & Yip (2011: 461–463).
- New code: src/cantonese/jyutping-ipa.js.
- New tests: tests/cantonese-ipa.test.mjs; command npm run test:cantonese-ipa; added to .github/workflows/quality.yml.

The inventory is only the LSHK character table's attested form set, not the full possible syllable grammar. Structural validity and source attestation are reported separately. The IPA adapter is experimental, broad, and not yet integrated into Han-text G2P or the existing browser/Python application.

Exact-head CI run 50167379892 was queued on commit 5b50b149eab6ebbc6ffe772af6a1bc055e5892f6; subsequent documentation commits may trigger a new run. Check the actual latest PR head and its run before reporting a result. A local git clone was attempted but DNS/network access to github.com failed; no local tests are claimed.

Current next tasks: inspect exact-head CI; fix adapter failures if any; implement Python parity; build the pinned contextual Jyutping engine spike; complete Ukrainian vowel/rime adaptation only after the phonological/orthographic decisions are evidence-backed.


### Full LSHK rime matrix follow-up

Added data/cantonese/lshk-rime-ipa-reference.json with the 60 rimes listed by the current LSHK scheme, mapped to the broad PyCantonese/Matthews–Yip IPA convention. Syllabic m and ng are separately represented. The current LSHK scheme notes that a and oet were added in 2018; a is included in the official rime matrix despite not appearing in the pinned character-table attestation set.

Found one table/scheme discrepancy: the LSHK character table has soei2 for 穗 (final oei), but oei is not listed among the current official scheme rimes. It is flagged REVIEW_REQUIRED and not silently normalized to eoi.

Regression test tests/cantonese-rime-reference.test.mjs checks all 60 rimes, the a/oet distinction, syllabic nasals and the oei outlier. CI step and npm run test:cantonese-rimes added.

The complete rime matrix is IPA evidence only. The Ukrainian vowel spelling/neutralization table remains TODO and must be designed separately.


### Python IPA parity

Added a separate experimental Python package, cantonese_ukrainian, with python/src/cantonese_ukrainian/ipa.py and python/tests/test_cantonese_ipa.py. It mirrors the JS syllable parser and IPA adapter, consumes the same canonical LSHK JSON data synchronized by scripts/generate-mappings.mjs, and is packaged with its data. Python wheel assertions and generated-data drift checks were updated. This is only Jyutping syllable → broad IPA parity, not contextual Han G2P or Ukrainian output parity.


### Scheme and character-table status separation

The JS and Python Jyutping parsers now return both rimeStatus (current official LSHK scheme membership) and inventoryStatus (attestation in the pinned character table). Tests protect a1 (scheme-listed, not table-attested), zi5 (scheme-listed rime but exact syllable+tone not table-attested), and soei2 (table-attested but oei is outside current scheme; REVIEW_REQUIRED).


### ToJyutping/PyCantonese source pin update

ToJyutping Python 3.2.0 is pinned at a692787e9af65b27310580604b1d69b96b2165be; JS 3.1.1 at d0e1df1eb2c4e0d9002c6d5e26e30fa4141d00b8. Both bundle the same trie.txt blob 2f72975ced950786bf97e5edaea5f6f49379fefb and declare BSD-2-Clause at repo/package level. The inspected package docs do not identify a separate source lineage/data-license statement for that trie, so redistribution is BLOCKED pending clarification. PyCantonese 5.0.0 is pinned at 3d729c01e53f6056cb1c6c527953837e9a106147 as an independent Python comparator; its G2P path uses HKCanCor/Rime-derived data and package installation has a Rust extension dependency. No benchmark accuracy has been claimed.


### Ukrainian vowel/rime proposal implementation

Added data/cantonese/ukrainian-rime-proposal.json with draft Ukrainian outputs for all 60 official LSHK rimes, plus separate syllabic nasal entries; data/cantonese/ukrainian-onset-proposal.json records the IPA-onset correspondences. The vowel mapping is based on the JIPA Ukrainian description (six vowels /i ɪ ɛ a ɔ u/, no contrastive vowel length): /aː,ɐ/→а, /i/→і, /ɪ/→и, /ɛ,e/→е, /ɔ,o/→о, /u,ʊ/→у, while /y,œ,ɵ/ are approximate mappings and remain REVIEW_REQUIRED. Offglides /i̯,u̯/ are proposed as й,у. /ŋ/ is proposed as нг (not нґ); this needs native-reader review.

IPA-first adapters now exist in JS and Python. They accept IPA onset/rime, retain lexical tone as metadata, omit tone from default Ukrainian spelling, and abstain on unsupported IPA. Aspiration spellings пх/тх/кх, цх and квх remain review-required because readers may interpret them as stop+/x/. Syllabic nasal output does not mark syllabicity in Ukrainian orthography.

Tests cover all 60 rimes and consonant mappings; exact-head CI is still pending. This is a complete proposal table, not an independently validated Ukrainian transcription standard.


---

## Final verification result — 2026-12-17

The corrected code/test head `1f3978ec11dc45dedc5bb3f6e14b0f21dd984aca` passed [Quality run 50169971034](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50169971034), **5/5 jobs**: verify and Python 3.10/3.11/3.12/3.13.

Within verify, all passed: npm install; data generation and drift; clean Python wheel and sdist build/install; Python package tests; JS unit/integration tests; Cantonese IPA adapter tests; complete 60-rime IPA matrix; IPA-first Ukrainian practical proposal tests; research benchmark corpus validators; acoustic input guards; production build; deterministic mapping generation; conversion benchmark; release constraints; Playwright browser installation and Chromium/WebKit browser regression tests.

A previous run failed only because the Python test retained an obsolete expected rimeStatus for zi5; the test was corrected, and the final full run passed. Local clone/test was blocked by DNS to github.com; CI is the verification source.

The tested code head is `1f3978ec...`. The subsequent commits that append final audit/handoff notes are documentation-only; no runtime/data/test code changed after the passing run.

### Current stop state

- DONE_VERIFIED: LSHK character-table inventory provenance; 60 scheme-listed broad IPA rime reference; JS/Python Jyutping syllable→IPA adapters; IPA-first JS/Python Ukrainian proposal adapters; all included regression and packaging checks on tested head.
- PARTIAL: Ukrainian consonant/vowel correspondences are a complete first proposal table but still require specialist/native-reader review, especially aspiration, front-rounded vowels, /ŋ/, glides and syllabic nasals.
- TODO: contextual Han-to-Jyutping engine benchmark, production G2P choice, sentence/word segmentation, full browser/Python Cantonese application integration.
- BLOCKED: ToJyutping bundled trie source lineage/data terms need confirmation before redistributing it; independent Cantonese and Ukrainian specialist review is not available in this run.
- DEFERRED: merge, release, publishing and deployment; PR remains draft/open.

Repository is a verified partial Cantonese prototype/research baseline, not release-ready and not yet a full text converter.


## Handoff continuation — 2026-12-18

**Working branch:** `chore/mirror-chinese-base-2026-12-17`  
**PR:** [#1 — draft, open, not merged](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/pull/1)

### Verification update

The previously pending final documentation-head Quality workflow [50170535587](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50170535587) completed successfully on `8a313486ba53ab77db94678eced0e3f2e72ea0cc`. A subsequent research-documentation commit `a8673624d5789ebd5897d46dfba3698ddfdacd11` and this handoff update are documentation-only; the prior CI run does not cover these later commits.

### New evidence added

See [Cantonese engine/source research](../../CANTONESE-ENGINE-SOURCE-RESEARCH.md):
- ToJyutping phrase handling is documented as dictionary matching plus ranked character candidates and user customization, with explicit limitations. It is not established as general semantic homograph resolution.
- The advertised 99% figure is not independently reproducible from the published README.
- PyCantonese's official G2P docs identify HKCanCor + Rime-Cantonese as the mapping sources, use segmentation for string input, and abstain with `None` on unknown characters/punctuation. Its documentation demonstrates `蛋` / `蛋糕` context-sensitive readings.
- PyCantonese package datasets have multiple licenses; HKCanCor is CC BY and CantoMap is GPL-3.0. Do not assume the package's MIT code license applies to all data.

### Current task ledger

| Task | Status | Acceptance |
|---|---|---|
| Jyutping syllable → IPA reference adapters (JS/Python) | DONE_VERIFIED | Prior full Quality run passed; all 60 scheme rimes covered. |
| IPA-first Ukrainian proposal adapters | DONE_VERIFIED (implementation only) | Proposal code/tests exist; phonetic and reader validation remains PARTIAL. |
| Latest Quality CI | DONE_VERIFIED | Run 50178054524 passed 5/5 on exact head `b6249e29e52a8b2ff15a3434d998a02b302366fc`. |
| ToJyutping trie data lineage | PARTIAL / BLOCKED | BSD-2-Clause repo notice confirmed; xjyutping documents partial Rime-derived word-list lineage; full trie inventory/build recipe and third-party obligations remain unresolved. |
| Contextual G2P head-to-head benchmark | TODO | Independently adjudicated gold, pinned engine outputs, segmentation/candidate/IPA/abstention metrics and reproducible artifacts. |
| Production engine selection | TODO | Evidence-gated on benchmark and licensing. |
| Full Cantonese text converter integration | TODO | Contextual G2P, segmentation, source-span mapping, JS/Python parity and browser UI. |
| Ukrainian practical spelling validation | PARTIAL / BLOCKED | Independent Cantonese/Ukrainian specialist and native-reader review, especially aspiration, /y œ ɵ/, /ŋ/, glides and syllabic nasals. |
| Merge/release/deployment | DEFERRED | Keep PR draft; no release or deployment without owner decision and closed gates. |

### Immediate next engineering action

Build a small SpiCE CC BY 4.0 external-domain subset from its audio and hand-corrected orthographic transcripts. Exclude its existing PyCantonese-derived Jyutping dictionary and coarse force-aligned phone tier from gold. Obtain two independent qualified annotations, adjudicate disagreements, preserve attribution, group splits by participant/session, and label the Metro Vancouver bilingual domain. Do not use WenetSpeech-Yue as unrestricted/commercial gold (CC BY-NC 4.0) or MagicHub Guangzhou CC BY-NC-ND 4.0 material as the HK core.


## G2P smoke implementation closeout — 2026-12-18

The non-gold G2P smoke harness is implemented under `research/cantonese-g2p-smoke/`. It pins ToJyutping Python 3.2.0, ToJyutping JavaScript 3.1.1 and PyCantonese 5.0.0, captures six `NOT_GOLD` fixtures, and uploads raw JSON outputs. A separate validator checks exact ToJyutping Python/JS parity on Jyutping, candidates and IPA; it does not score correctness.

**Verified runs on code/test head `0035e34847465c1b1870d008718d301d4dfaa079`:**
- [Cantonese G2P smoke comparison 50173783194](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50173783194): success; all output-capture, parity and non-gold guard steps passed; raw artifacts uploaded.
- [Quality checks 50173783182](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50173783182): success, 5/5 jobs, including Python 3.10–3.13, package builds/tests, JS tests, Cantonese adapters, data generation, build, release constraints and browser regression tests.

**Smoke observations (not gold):**
- ToJyutping Python/JS outputs matched on all six inputs.
- Both ToJyutping and PyCantonese returned `蛋 → daan2` and `蛋糕 → daan6 gou1`.
- For `上堂終於講到分數`, PyCantonese segmented `分數` and returned `fan6 sou3`, while ToJyutping's default returned `fan1 sou3` as character readings. This must be independently adjudicated; neither output is designated correct.
- Word segmentation differs on `好學生`.
- All three paths abstained on `𠮷` and punctuation.
- IPA tone notation differs between engines; do not compare raw IPA strings without a normalized contract.
- PyCantonese first-call initialization was about 1.16 seconds on this CI runner; later calls were warm. These timings are diagnostics, not a benchmark.

**Next actual blockers:** independent gold and expert adjudication; ToJyutping trie provenance/redistribution terms; specialist/native-reader validation of Ukrainian mappings; later browser/Python text-converter integration. No external dictionary files are redistributed, no accuracy score is claimed, and PR #1 remains draft/open.

The commits after `0035e348...` update only research documentation/handoff. They still require a new exact-head Quality run before the final documentation state is marked verified.


## Gold-corpus protocol and license review — 2026-12-18

Implemented an empty gold-corpus template, JSON Schema, standard-library validator and synthetic unit tests in `research/cantonese-g2p-smoke/`. The validator requires contextual interpretation, source citation/locator/license and redistribution status, language variant, fixed split, independent annotator IDs, two annotations plus adjudicator rationale for any ADJUDICATED row, IPA convention, and no source-ID leakage across splits. The template has zero records: no unreviewed output has been promoted to gold.

**Important source clarifications:**
- ToJyutping's upstream repository declares BSD-2-Clause, so repository-level source/binary redistribution permission is explicit with notice conditions. The embedded 370 KB trie still lacks a complete source inventory/build lineage; do not bundle it until that is clarified.
- PyCantonese documents HKCanCor + Rime-Cantonese as the G2P mapping sources. HKCanCor CC BY and Rime main data CC BY 4.0; PyCantonese package distribution also includes separately licensed datasets (CantoMap GPL-3.0, Common Voice MPL-2.0, CC0 parallel corpus). Do not assume MIT code license covers the data.
- HKCanCor/Rime are not independent held-out test data for PyCantonese because they are documented mapping sources.
- Correction to smoke interpretation: ToJyutping README itself explains default `分數` falls back to character readings `fan1 sou3`, while a custom phrase entry can set `fan6 sou3`; it documents multiple semantic/context readings. PyCantonese performs segmentation on string input. This is an underspecified-context/phrase-coverage difference, not an engine correctness verdict.

A test-first regression check first failed as expected on head `2de1b354...`: the adjudicator ID could equal an annotator ID. The validator was fixed to require a distinct adjudicator identity. The smoke workflow [50178054552](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50178054552) passed on exact code/test head `b6249e29e52a8b2ff15a3434d998a02b302366fc`, including the template gate, seven synthetic unit tests, all engine captures, non-gold guard and ToJyutping Python/JS parity. Full Quality workflow [50178054524](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50178054524) also passed 5/5 on that exact head. No real gold records, accuracy scores, corpus audio, or redistributed third-party dictionaries have been added. The validator is a process/provenance gate, not a phonetic correctness judge or legal opinion.


## xjyutping source-map research — 2026-12-18

Added an external contextual baseline to `docs/CANTONESE-ENGINE-SOURCE-RESEARCH.md`. xjyutping 1.5.0 describes ~104k-word contextual segmentation, word-level readings ahead of character defaults and visible guess status for unresolved polyphones. Its source map attributes character/default readings primarily to LSHK + Rime (CC BY 4.0), uses the ToJyutping word list to choose among Rime readings and add 512 words, adds CC BY-SA 3.0 sources, and includes book data with no stated license. Its derived dictionary is CC BY-SA 4.0. Upstream reports 95.6% on a held-out half of HKCanCor and 91.7% on selected fresh disagreement cases; neither score is reproduced here, and HKCanCor is not independent test data for PyCantonese.

This is partial evidence about ToJyutping's word-list lineage, not a full provenance inventory for its trie. Do not bundle either ToJyutping's trie or xjyutping's derived dictionary until all source and license obligations are established.


## Independent corpus source screen — 2026-12-18

SpiCE (CC BY 4.0; 34 Metro Vancouver Cantonese-English bilingual participants) is the best candidate for a small manually re-annotated subset from audio and hand-corrected orthographic transcripts. Do not use its existing Jyutping dictionary or force-aligned phone tiers as independent PyCantonese gold: the Jyutping dictionary was generated with PyCantonese plus manual entries, and phone tiers were only coarsely inspected. Treat it as an external bilingual-community domain and split by participant/session.

WenetSpeech-Yue is CC BY-NC 4.0 and has automatic ASR/Jyutping confidence metadata; use only for non-commercial hard-case mining, never as gold without human audio review. MagicHub Guangzhou Cantonese corpora are CC BY-NC-ND 4.0 and remain a separate regional/restricted lead, not the Hong Kong core.

No corpus/audio was downloaded or copied. Source details and URLs are in `docs/CANTONESE-ENGINE-SOURCE-RESEARCH.md`. Next step is an actual rights-checked SpiCE subset with two independent annotations and adjudication.


## Cantonese continuation handoff — 2026-12-18

Repository: ClippyFirst/Cantonese-Ukrainian-Phonetic-System  
Active PR: #1, open Draft, base main.  
Working branch: chore/mirror-chinese-base-2026-12-17.  
Current code head at handoff update: 76e8a66481a37b13e197c650b9839e24b65fa3b0 (157 commits ahead of main, no merge performed).

### Work in this continuation

- Added source.leakage_groups to the gold-corpus record contract. Use anonymized IDs for every related participant, session, source document and derivative lineage; groups may not cross train/validation/test/challenge.
- Validator now rejects unknown metadata fields at the document, record, source, annotation and adjudication levels.
- Expanded synthetic validator tests from seven to ten. Tests encode process rules only; they contain no linguistic gold.
- Added docs/CANTONESE-GOLD-CORPUS-GATE-2026-12-18.md.

### Verification

- Cantonese G2P smoke workflow 50245071236: success on this code head.
- Quality workflow 50245071263: the corpus-protocol validation step and Python 3.10–3.13 package jobs passed; the full verify job was still running when this handoff was written. Recheck the exact final HEAD and record its final result.
- Do not claim a gold corpus, production G2P, or Cantonese converter. The inherited browser and Python application paths remain Mandarin-specific.

### Current blockers

1. SpiCE: CC BY 4.0 reuse terms and corpus citation are verified. The subset still needs a careful ethics/participant-scope check, two independent qualified annotations, a separate adjudicator, and participant/session-grouped split assignment. The existing PyCantonese-derived Jyutping and forced-aligned phone tiers are not independent gold.
2. ToJyutping: repository code license BSD-2-Clause is verified; trie data provenance is only partially explained by xjyutping's downstream source map. Do not bundle until upstream confirms file-level lineage/build recipe and applicable data obligations.
3. Production engine: no independent held-out contextual gold benchmark.
4. Ukrainian output: phonetic/orthographic specialist and native-reader validation remain absent.
5. Runtime: full contextual Han-to-Jyutping and browser/Python converter integration remain unimplemented.

Keep PR #1 Draft. Do not merge or publish a release.


## Final exact-head verification — 2026-12-18

- Current PR branch: chore/mirror-chinese-base-2026-12-17
- Validator/code implementation commit: dbd5961f00fca641cf5b5e273d1fc37e35ff64ec; a subsequent documentation-only closeout commit updates this handoff. Use the current PR head for the exact final SHA.
- PR #1: open, Draft, base main; no merge or release.
- Branch comparison: 158 commits ahead, 0 behind main.
- Quality workflow 50245307132: success, all 5 jobs, on exact HEAD.
- Cantonese G2P smoke workflow 50245307056: success on exact HEAD.
- The new corpus process gate passed with required anonymized leakage groups and strict unknown-field rejection. Ten synthetic tests; zero gold Cantonese records.

The preceding Quality run 50245071263 was cancelled by the subsequent documentation push and is not counted. Use 50245307132 as the authoritative exact-HEAD evidence.

The remaining blockers are real: independent SpiCE re-annotation/adjudication; complete ToJyutping trie data lineage; independent contextual G2P benchmark and production engine decision; specialist/native-reader validation of Ukrainian output; and full Cantonese browser/Python conversion integration. The mirrored application remains Mandarin-specific.


## Continuation — corpus schema envelope correction (2026-12-18)

- Found and fixed a contract mismatch: the JSON Schema previously described one record at the root, but the template and Python validator consume a corpus document with `schema_version`, `corpus_id`, and `records`.
- The schema now describes that document envelope and defines record items under `$defs/record`; README and corpus-gate/audit notes were updated.
- Added a regression test for the schema envelope and record reference. Expected synthetic corpus-validator test count is now 11; no real Cantonese gold records or phonetic labels were added.
- Exact-head Quality and G2P smoke workflows must be checked after the final docs/code push. Do not count prior runs as verification of this correction.
- Scope remains research-only; production G2P, independent annotation, Ukrainian expert review and end-to-end text conversion remain open.


## Continuation — schema version strict typing (2026-12-18)

- Found a Python edge case: `True == 1`, so boolean `schema_version: true` passed the prior executable gate despite the intended integer version contract.
- Validator now requires an actual integer equal to 1; JSON Schema explicitly declares `type: integer` and `const: 1`.
- Added a regression test rejecting boolean schema versions. Synthetic validator suite count: 12. Exact-head CI pending.


## Exact-head verification closeout — 2026-12-18

- Final verified implementation/documentation head at verification time: `43156af7cf0e8dbbe172e34ff0c0e86dce4cf95e`; branch `chore/mirror-chinese-base-2026-12-17`, 174 commits ahead and 0 behind `main` (base `afb3501b9a07be1418713617a8c8b1a1512a37ee`).
- [Quality workflow 50249238526](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50249238526): **success, 5/5 jobs** on that exact SHA. This includes Python 3.10–3.13, package wheel/sdist checks, Python and JavaScript suites, Cantonese corpus protocol, Jyutping/IPA adapters, 60-rime matrix, IPA-first Ukrainian proposal, benchmark/acoustic validators, production build, generated-data determinism, conversion benchmark, release constraints, and browser regressions.
- [Cantonese G2P smoke workflow 50249238570](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50249238570): **success** on the same SHA.
- The strict schema-version validator and regression test (12 synthetic corpus-validator tests total) are now `DONE_VERIFIED` as an engineering/process gate. The corpus still has zero real Cantonese gold records; tests do not establish pronunciation accuracy or legal clearance.
- PR #1 remains **open Draft**, mergeable but intentionally unmerged. No release, deployment, dataset import or license change was performed.

### Current Cantonese task ledger

| Work item | Status | Acceptance / evidence still required |
|---|---|---|
| Gold-corpus schema envelope, strict integer version, closed fields, leakage groups and synthetic regressions | DONE_VERIFIED | Quality 50249238526 and G2P smoke 50249238570 on exact SHA; process validation only. |
| Six-fixture ToJyutping/PyCantonese smoke capture and ToJyutping Python/JS parity | DONE_VERIFIED (limited smoke scope) | Smoke workflow; fixtures remain NOT_GOLD and do not establish engine accuracy. |
| Independent SpiCE-derived gold subset | TODO | Rights/ethics-safe selection, two independent qualified audio annotations, adjudication, explicit IPA convention and participant/session/source-lineage split isolation. |
| Full ToJyutping trie lineage | BLOCKED | Upstream file-level source inventory/build recipe and applicable third-party data obligations; repository BSD-2-Clause alone is insufficient to establish trie provenance. |
| Contextual G2P benchmark and production engine selection | TODO | Independent held-out gold; report segmentation, exact-match, candidate recall, tone/coda, coverage, abstention and latency. |
| Ukrainian practical spelling validation | BLOCKED | Independent Cantonese phonetics/Ukrainian orthography review and native-reader evaluation; current mappings remain proposals. |
| Full Cantonese browser/Python text converter | TODO | Contextual Han-to-Jyutping, segmentation, source-span preservation, IPA-first Ukrainian integration and cross-runtime/browser parity. Current copied application remains Mandarin-specific. |
| Merge/release/deployment | DEFERRED | PR remains Draft; no production release until linguistic, data-rights and runtime gates are met. |

The repository remains a **partial research prototype**, not a release-ready Cantonese converter. Green CI establishes engineering integrity only; it does not close linguistic, corpus, licensing or product-integration blockers.


## Executable Jyutping → IPA → Ukrainian syllable bridge — 2026-12-18

Implemented an explicit syllable-level bridge in both runtimes:
- JavaScript export: `transcribeJyutpingSyllable()` in `src/cantonese/ukrainian-practical.js`.
- Python export: `transcribe_jyutping_syllable()` from `cantonese_ukrainian`.

The bridge calls the structural Jyutping/IPA adapter first and passes only IPA onset/rime plus separate lexical-tone metadata to the Ukrainian practical adapter. It returns the full IPA token and a nested Ukrainian proposal result. Unsupported IPA remains `UNSUPPORTED`; mapping statuses remain `PROPOSED` or `REVIEW_REQUIRED`. No Han-text G2P, segmentation, source spans or linguistic gold were added.

### Ledger update

| ID | Task | Status | Acceptance / evidence |
|---|---|---|---|
| YUE-008 | Connect Jyutping parser/IPA adapter to Ukrainian proposal in JS and Python | DONE_VERIFIED (syllable-level only) | Exact-head Quality run 50251730164 passed 5/5 jobs, including Python 3.10–3.13, Python/JS suites, Cantonese adapters, 60-rime checks, build, generated-data determinism, release checks and browser regressions. Smoke run 50251730077 passed. |
| YUE-006 | Full contextual Han-text converter and runtime integration | TODO | Still requires an accepted contextual Han-to-Jyutping engine, segmentation, source-span preservation, sentence-level conversion, browser UI and cross-runtime parity. |

Regression examples include `zi1 → tsi55 → ці` and explicit `UNSUPPORTED` for the structurally parseable but unmapped `soei2` IPA rime. These tests verify adapter wiring and status propagation, not correctness of the proposed Ukrainian spelling.

### Exact-head verification

- Branch: `chore/mirror-chinese-base-2026-12-17`; verified code/documentation head: `e8f83775ea2b6d0b9d7484f6085093ddac6d25c3`.
- [Quality #144](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50251730164): **success, 5/5 jobs**.
- [G2P smoke #47](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50251730077): **success**.
- At this point the branch was 184 commits ahead and 0 behind `main` (base `afb3501b9a07be1418713617a8c8b1a1512a37ee`).
- PR #1 remains open Draft and unmerged. No release, deployment, dataset import or license change.

The repository remains a partial research prototype, not a release-ready or full end-to-end Cantonese converter. Independent gold annotation, complete ToJyutping trie lineage, engine selection and Ukrainian expert/native-reader review remain open.


## Exact-head verification closeout — 2026-12-18 (documentation HEAD 84d844e)

- Branch: `chore/mirror-chinese-base-2026-12-17`; PR #1 remains open Draft, mergeable and intentionally unmerged.
- The implementation plus prior documentation HEAD `84d844ef559da092c21f502ae02cf0982a9e5703` compares to `main` at `afb3501b9a07be1418713617a8c8b1a1512a37ee` as **188 commits ahead, 0 behind**.
- [Quality workflow #145](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50252080762): **success, 5/5 jobs**, on exact SHA `84d844ef559da092c21f502ae02cf0982a9e5703`. The verify job completed package wheel/sdist checks, Python tests, corpus protocol validation, JS tests, Jyutping/IPA and 60-rime checks, IPA-first proposal tests, benchmark/acoustic validators, production build, generated-data determinism, conversion benchmark, release constraints, browser installation and browser regression tests. Python matrix jobs passed on 3.10, 3.11, 3.12 and 3.13.
- [Cantonese G2P smoke #48](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50252080885): **success** on the same SHA.
- This closeout records engineering verification only. Six smoke fixtures remain `NOT_GOLD`; the gold corpus has zero real Cantonese gold records. The syllable bridge is not contextual Han-text G2P and does not validate the proposed Ukrainian spellings.
- Current task ledger remains: corpus process/schema gate and syllable-level Jyutping→IPA→Ukrainian bridge `DONE_VERIFIED`; independent SpiCE annotation and contextual G2P benchmark `TODO`; complete ToJyutping trie lineage and Ukrainian expert/native-reader validation `BLOCKED`; full contextual browser/Python text converter `TODO`; merge/release/deployment `DEFERRED`.
- No dataset/audio was imported, no third-party dictionary was redistributed, and no merge, release or deployment was performed.

The documentation update itself changes the branch SHA. Re-run and inspect Quality plus G2P smoke on the resulting final documentation HEAD before treating that new SHA as fully verified.


## 60-rime end-to-end IPA-first bridge regression — 2026-12-18

The JavaScript and Python integration suites now exercise every row in the existing 60-rime reference matrix through the combined Jyutping → IPA → Ukrainian syllable bridge, rather than validating the IPA and Ukrainian mapping layers only in separate tests. For each existing row, the regression asserts that the bridge's IPA equals the existing Jyutping→IPA adapter output and that its Ukrainian proposal equals the matrix's current proposal. This adds integration coverage only; it does not add or alter phonetic reference data, establish gold labels, or validate Ukrainian spelling with independent readers.

- Task YUE-009 — 60-rime cross-runtime bridge integration coverage: **DONE_VERIFIED**.
- [Quality workflow #149](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50254367785): **success, 5/5 jobs**, exact tested code HEAD `d064e504de8005e1ec7b9235c35e6b93e362452f`. Python package tests passed on 3.10, 3.11, 3.12 and 3.13. The main verify job passed generated-data determinism, clean wheel/sdist checks, Python and JavaScript suites, corpus protocol, Jyutping/IPA adapters, full 60-rime matrix, IPA-first bridge, benchmark/acoustic validators, production build, conversion benchmark, release constraints and browser regression tests.
- [Cantonese G2P smoke #52](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50254367835): **success**.
- The branch remains `chore/mirror-chinese-base-2026-12-17`; PR #1 remains open Draft and unmerged. No merge, release, deployment, corpus import or licensing change was made.
- Existing blockers are unchanged: no independently annotated Cantonese gold corpus; contextual Han-text G2P, segmentation and source-span pipeline remain unimplemented; full ToJyutping trie provenance remains unresolved; Ukrainian proposal still requires expert/native-reader validation. The 60-rime integration suite verifies adapter consistency, not those linguistic acceptance criteria.

The above exact-head CI evidence applies to code HEAD `d064e504...`; any subsequent documentation-only commit must receive its own exact-HEAD CI verification before that new SHA is called fully verified.


## Full LSHK character-table Jyutping inventory IPA parser coverage — 2026-12-18

The JavaScript and Python adapter suites now iterate over all 2,336 forms in the existing LSHK-attested Jyutping character-table inventory. For every form, tests verify normalization, the inventory provenance tag, a supported typed tone contour, a non-empty segmental IPA representation, and the complete IPA serialization. This is structural/parser coverage only: it does not add pronunciations, establish independent phonetic gold labels, or claim Ukrainian orthography validation.

- Task YUE-010 — exhaustive parser coverage for the existing 2,336-form LSHK inventory: **DONE_VERIFIED**.
- [Quality workflow #151](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50266001397): **success, 5/5 jobs**, exact tested code HEAD `88616c1685e93b530eef0a07e60b3c3f447a3e65`. Main `verify` passed generated-data determinism, clean wheel/sdist checks, Python and JavaScript tests, corpus protocol, Jyutping/IPA adapters including all 2,336 forms, full LSHK rime/IPA matrix, IPA-first Ukrainian adapter, benchmark/acoustic validators, production build, conversion benchmark, release constraints and browser regression tests. Python package matrix passed on 3.10, 3.11, 3.12 and 3.13.
- [Cantonese G2P smoke #54](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50266001090): **success**.
- The branch remains `chore/mirror-chinese-base-2026-12-17`; PR #1 remains open Draft and unmerged. No merge, release, deployment, dataset import or licensing change was made.
- Remaining acceptance blockers: independently annotated Cantonese gold corpus and expert review; contextual Han-text G2P with segmentation/source spans; verified full ToJyutping trie provenance; Ukrainian expert/native-reader validation. These are not satisfied by inventory parser coverage.



## Final exact-head verification closeout — 2026-12-18

- Audited branch head: `32d27f309900de8ea242f837d6af479febeb3d2a`; default branch `main` is `afb3501b9a07be1418713617a8c8b1a1512a37ee`. Compare: **202 commits ahead, 0 behind**, 183 changed files.
- [Quality workflow #155](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50268695600): **success, 5/5 jobs** on exact SHA `32d27f309900de8ea242f837d6af479febeb3d2a`. The main `verify` job completed the clean Python wheel install, sdist tests/fixtures check, Python tests, corpus protocol, JavaScript unit/integration tests, Cantonese Jyutping/IPA adapter tests, complete LSHK rime/IPA matrix, IPA-first Ukrainian bridge tests, benchmark/acoustic guards, production build, deterministic generated data, conversion benchmark, release constraints, browser installation and browser regression tests. Python package matrix passed on 3.10, 3.11, 3.12 and 3.13.
- [Cantonese G2P smoke #55](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50268695625): **success** on the same exact SHA. This remains a six-fixture NOT_GOLD smoke/parity test, not an accuracy benchmark.
- Quality artifacts include the built Python distributions and browser visual-QA evidence. They are CI artifacts, not a public release.
- YUE-010 — structural parser coverage of all 2,336 LSHK-attested forms in both JS and Python — is `DONE_VERIFIED`; Quality #151 passed on code HEAD `88616c1685e93b530eef0a07e60b3c3f447a3e65`, and the latest exact-head run #155 also passed.
- PR #1 remains **open Draft**, mergeable and unmerged; it contains 202 commits and 183 changed files. The preserved `research/gold-corpus-leakage-groups-2026-12-18` branch is an ancestor of the PR branch (PR branch 45 commits ahead, 0 behind); it was not deleted or rewritten. No review threads or additional PRs were found.
- No merge, release, deployment, external corpus import, audio import, third-party trie redistribution or license change was performed. Local tests are not claimed; the earlier local clone attempt was blocked by DNS, so GitHub Actions is the authoritative verification.

### Final ledger and readiness

| Work item | Status | Acceptance still outstanding |
|---|---|---|
| Corpus schema, strict typing, closed fields, leakage-group controls and synthetic tests | DONE_VERIFIED (process gate only) | Independent real gold records. |
| Six-fixture ToJyutping/PyCantonese smoke and JS/Python parity | DONE_VERIFIED (NOT_GOLD scope only) | Independent accuracy evaluation. |
| Jyutping → IPA → Ukrainian syllable bridge and 60-rime integration | DONE_VERIFIED (syllable-level proposal) | Independent linguistic validation. |
| All 2,336 LSHK inventory forms structurally parsed in JS/Python | DONE_VERIFIED | Does not establish independent phonetic truth. |
| Independent SpiCE-derived gold subset | TODO | Rights/ethics-safe subset, two independent qualified annotations, adjudication and leakage-safe splits. |
| Complete ToJyutping trie data lineage | BLOCKED | Upstream file-level source inventory, reproducible build recipe and third-party data terms. |
| Contextual G2P benchmark and production engine selection | TODO | Independent held-out gold and segmentation, tone/coda, candidate, coverage, abstention and latency metrics. |
| Full browser/Python Cantonese text converter | TODO | Contextual Han-to-Jyutping, segmentation, source spans, sentence-level IPA-first conversion and cross-runtime/browser parity. Inherited application remains Mandarin-specific. |
| Ukrainian practical spelling validation | BLOCKED | Independent Cantonese phonetics/Ukrainian orthography review and native-reader evaluation. |
| Merge/release/deployment | DEFERRED | Reassess only after research, licensing and product acceptance gates pass. |

**Readiness decision:** partial, engineering-verified Cantonese research prototype with an experimental end-to-end text path; not release-ready. Green CI verifies engineering reproducibility and adapter consistency, not linguistic accuracy, dataset rights or Ukrainian user acceptance.

## Cantonese end-to-end and IPA benchmark closeout — 2026-12-18

Code head verified before this documentation update: `ac22d716f52e8eb66737fb8eef1fd41aeb6445a8`.
- Quality CI [run 50276355831](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50276355831): **success, 5/5 jobs**, exact head above. Python 3.10, 3.11, 3.12 and 3.13 all pass. Clean wheel install, sdist install/tests, JS unit/integration, Python package tests, corpus/benchmark validators, Cantonese Jyutping/IPA adapter tests, full LSHK rime/IPA matrix, IPA-first Ukrainian adapter, full-text converter tests, build, browser regressions, visual-QA upload and release constraints all passed.
- Browser regression suite: **67 passed, 1 skipped**. The new Cantonese page conversion, clear/punctuation behavior and 320px no-overflow check passed. The single skip is an existing intentionally skipped visual test.
- G2P smoke [run 50276355698](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50276355698): **success** on the same head. It remains a six-fixture NOT_GOLD smoke/parity test, not an accuracy benchmark.
- Release check: security and required-file checks passed; production `dist` was **912,402 bytes** against the 2,000,000-byte limit. Production source maps are disabled to keep deployable output below the existing budget; source remains versioned in Git.
- This pointer records the exact code/validator head and its successful Quality/G2P checks. The final pointer commit itself is also subjected to the same CI gates.

### Task ledger

| ID | Work item | Status | Evidence / remaining acceptance |
|---|---|---|---|
| YUE-011 | ToJyutping source-data lineage and license audit | PARTIAL | Historical pre-trie `preprocess.py` is recovered; Rime dictionary source commit and CC BY 4.0 license are pinned; frequency selection and OpenCC t2s transform are documented. The exact trie encoder and historical OpenCC package version are absent, so byte-for-byte trie reproduction is not yet verified. |
| YUE-012 | Contextual Cantonese text → Jyutping → IPA → Ukrainian proposal | DONE_VERIFIED (experimental scope) | Separate browser page and Python API; source code-point/UTF-16 spans, candidate readings, multi-syllable character readings, punctuation, unknown-character preservation, typed segmental IPA and lexical-tone arrays, Ukrainian statuses/abstention. Quality # run above. |
| YUE-013 | Independent Cantonese → IPA benchmark research and scoring protocol | DONE_VERIFIED (protocol only) | Source comparison, empty gold template, two-annotator/adjudication/leakage validator, segmental PER, exact syllable accuracy, tone accuracy and coverage scorer. No gold records have been admitted; no engine accuracy is claimed. |
| YUE-014 | Ukrainian practical transcription mapping | PARTIAL | IPA-first adapter is wired into the text runtime. Mapping rows remain PROPOSED/REVIEW_REQUIRED; independent Cantonese phonetics/Ukrainian orthography review and native-reader evaluation are still required. |
| YUE-015 | Browser/Python ToJyutping parity | PARTIAL | Shared smoke fixture `咁啱 → gam3 ngaam1` passes. Browser pins JS 3.1.1; Python pins 3.2.0. Full dictionary/corpus parity is not established. |
| YUE-016 | Lexical word segmentation and sentence-level prosody | TODO | Current output is syllable-spaced; no validated lexical word boundaries, tone-sandhi model or phrase prosody are asserted. |
| YUE-017 | Independent IPA gold acquisition and accuracy benchmark | BLOCKED | HKCAC access/rights are unresolved; CJKI requires paid licensing; CUSYL is paid and its IPA label format is unverified; SpiCE's existing phone tier is not independent gold. Requires rights-cleared material plus two qualified annotators and adjudication. |
| YUE-018 | Production release / merge / deployment | DEFERRED | Prototype is engineering-verified but not linguistically validated or product-approved. PR #1 remains Draft; no merge, release or deployment was performed. |

### Benchmark findings

- `xjyutping 1.5.2` reports 95.6% character accuracy on held-out HKCanCor (97.9% excluding sentence-final particles/interjections), 97.5% on CantoMap particles, and 95.3% human judgments on disagreement cases in fresh speech sentences; its ToJyutping 3.2.0 baseline is reported at 92.6%/96.1%, 83.0% and 60.7% respectively. These are maintainer-reported Jyutping results, not IPA accuracy and not independently reproduced here.
- `yue-g2p-benchmark` provides contextual Jyutping component scoring (onset/nucleus/coda/tone), not IPA gold. Its README warns about a model artifact with a reported backdoor; the model was not downloaded or executed.
- Direct IPA candidates: HKCAC (~170k characters, historical orthographic + IPA transcription, access/copyright constraints); CJKI Yue Phonetic Database (large licensed IPA/SAMPA-capable lexicon); CUSYL (~1,800 pitch-marked syllables/7,200 tokens, paid, IPA labels not confirmed).
- PyCantonese `g2p()` is an independent implementation baseline, not ground truth. SpiCE CC BY 4.0 audio is useful for reannotation, but its existing Cantonese phone tier was force-aligned from PyCantonese-derived pronunciations and not manually corrected.

**Readiness:** partial engineering-verified Cantonese research prototype. The text path is now executable end-to-end, but full ToJyutping build reproducibility, word segmentation, independent IPA gold, Ukrainian expert review and product licensing remain unresolved. Not release-ready.


## Continuation closeout — candidate selection and benchmark hardening (2026-12-18)

Starting code HEAD: `1cc0e59b5e87e3ce9c3ccd8df0461a4424ecc0bc`. Implementation remained on the existing PR #1 branch `chore/mirror-chinese-base-2026-12-17`; no default-branch changes, merge, release or deployment were made.

### Verified changes

- Added `selectionPolicy` to both JS and Python text API results (including empty input), explicitly distinguishing ToJyutping's primary engine candidate from adjudicated pronunciation. Added the corresponding UI disclosure and removed misleading "context-selected" phrasing.
- Updated the IPA result label to describe the project's own Matthews & Yip-based IPA adapter, not PyCantonese as the runtime implementation.
- Added cross-runtime regression coverage for `上堂終於講到分數`: the engine-primary reading for `分` is `fan1`, while `fan6` remains visible as an alternative. This fixture is NOT_GOLD and asserts engine behavior only.
- Inspected the actual six-fixture smoke artifact: JS 3.1.1 and Python 3.2.0 ToJyutping readings/candidate lists agree on all six fixed fixtures. This upgrades the narrow smoke-parity evidence, not full dictionary parity or pronunciation accuracy.
- Hardened the IPA benchmark scorer so malformed prediction rows and non-string IPA/tone fields fail with clear `ValueError` messages rather than raw `AttributeError`/`TypeError`. Regression tests first reproduced the malformed-input failures, then passed after the fix.
- Corrected benchmark documentation to state that ToJyutping supplies primary/candidate Jyutping, the repository owns the downstream IPA adapter, and PyCantonese is an external comparison baseline.

### Exact-head verification

- Quality CI [run #170](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50286603266): success, all five jobs, exact HEAD `c78948e2ea2b89fc0ae7b5837029d9f31b745d7d`. This includes Python 3.10–3.13, wheel/sdist checks, JS/Python tests, benchmark validator/scorer tests, build/release checks and browser tests.
- G2P smoke [run #73](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50286603261): success on `c78948e2...`; its six fixtures remain NOT_GOLD.
- Quality CI [run #173](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50287527743): success, all five jobs, exact HEAD `04093c3db3b2aca65bc263b87f41d68b812eb787`, including the new JS/Python phrase-candidate regression tests and browser suite.
- G2P smoke [run #76](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50287527852): success on `04093c3d...`.

### Reconciled task ledger

| ID | Work item | Status | Remaining acceptance |
|---|---|---|---|
| YUE-011 | ToJyutping source-data lineage | PARTIAL | Rime source commit/blob, CC BY 4.0, historical frequency selection and OpenCC t2s step are traced. Exact serializer/build recipe and historical OpenCC version still lack byte-for-byte reproduction. |
| YUE-012 | Browser/Python Han → Jyutping candidates → IPA → Ukrainian proposal | DONE_VERIFIED (experimental scope) | API/UI preserve per-character spans, candidates, multi-syllable characters, IPA-first adaptation, uncertainty and unsupported states. Primary reading is explicitly not adjudicated; lexical word segmentation remains outside scope. |
| YUE-013 | IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Validator, adjudication/leakage gates, segmental PER, exact syllable accuracy, tone accuracy, coverage and malformed-prediction guards are tested. Gold corpus remains empty; no IPA accuracy score exists. |
| YUE-014 | Ukrainian practical spelling | PARTIAL | IPA-first bridge is executable; mapping remains PROPOSED/REVIEW_REQUIRED pending independent Cantonese phonetic, Ukrainian orthographic and native-reader validation. |
| YUE-015 | JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD smoke fixtures only) | Full dictionary/corpus parity remains unverified; JS 3.1.1 and Python 3.2.0 are different package releases. |
| YUE-016 | Lexical segmentation and sentence prosody | BLOCKED | No rights-cleared, dual-runtime-compatible segmenter has been selected; PyCantonese is a research comparator with mixed-source training data. Acceptance requires licensed model/data, word offsets, JS/Python parity, and separately evidenced tone-sandhi/prosody behavior. |
| YUE-017 | Independent IPA gold and accuracy benchmark | BLOCKED | Requires rights-cleared audio/transcripts, two qualified independent annotators, adjudication, explicit convention and leakage-safe splits. |
| YUE-018 | Merge/release/deployment | DEFERRED | PR #1 remains Draft; linguistic, data-rights and product acceptance gates are not met. |

**Readiness:** partial, engineering-verified research prototype; not release-ready. CI proves software/build integrity and narrow smoke parity, not independent pronunciation accuracy, full segmentation, licensing clearance or Ukrainian orthographic acceptance.


## Final exact-head closeout after localized uncertainty disclosure — 2026-12-18

- Final implementation HEAD before this documentation update: `02695075516ba57c08efcc5350a885a642b2c9a7`.
- Quality CI [run #178](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50288860657): **success, all 5 jobs**, exact HEAD above. This includes Python 3.10–3.13, wheel/sdist reproducibility, package tests, JavaScript integration, Cantonese IPA scorer/validator, generated-data determinism, production build/release checks and browser regression tests. Browser regression now asserts that the selection/segmentation caveat is visible in Ukrainian.
- G2P smoke [run #81](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50288860674): **success**, same exact HEAD. Six fixtures remain NOT_GOLD.
- On the six-fixture artifact (25 aligned character rows), ToJyutping JS/Python agree 25/25; PyCantonese/ToJyutping agree 24/25 after character alignment. The single difference is `分: fan1/fan6` in `分數`. This is differential smoke agreement only, not an accuracy score or adjudication.
- The API now returns `selectionPolicy` and `segmentation`; the browser renders a Ukrainian disclosure that the primary ToJyutping reading is not an independent gold label and word boundaries are not asserted.
- The scorer rejects malformed prediction objects and non-string IPA/scalar tone types with clear errors. Its synthetic tests pass; the adjudicated IPA gold template remains empty.

### Final task ledger

| ID | Work item | Status | Acceptance still outstanding |
|---|---|---|---|
| YUE-011 | ToJyutping data/source lineage | PARTIAL | Rime source and CC BY 4.0 lineage plus historical frequency/OpenCC transform traced; exact original encoder/build recipe and historical OpenCC version not byte-reproduced. |
| YUE-012 | Experimental browser/Python text path | DONE_VERIFIED (experimental scope) | Executable ToJyutping primary/candidates → local Jyutping parser → typed IPA → Ukrainian proposal; source spans, unknowns, alternatives and uncertainty are preserved. It is not a validated lexical segmenter or adjudicated G2P. |
| YUE-013 | IPA benchmark protocol and scorer | DONE_VERIFIED (protocol only) | Validation, adjudication/leakage gates, segmental PER, exact syllable accuracy, tone accuracy, coverage and malformed-input tests pass. No gold records and no IPA accuracy result. |
| YUE-014 | Ukrainian practical adaptation | PARTIAL | IPA-first runtime exists; independent phonetic/orthographic expert review and native-reader evaluation remain required. |
| YUE-015 | JS/Python engine parity | DONE_VERIFIED (six NOT_GOLD smoke fixtures only) | Full dictionary/corpus parity is unverified; versions remain JS 3.1.1 and Python 3.2.0. |
| YUE-016 | Lexical word segmentation and sentence prosody | BLOCKED | Requires a rights-cleared, dual-runtime-compatible segmenter with source spans and separate tone-sandhi/prosody evidence. PyCantonese is a comparison baseline, not yet a licensed product dependency. |
| YUE-017 | Independent IPA gold and accuracy benchmark | BLOCKED | Requires rights-cleared speech/text, two qualified independent annotators, adjudication, explicit convention and leakage-safe splits. |
| YUE-018 | Merge/release/deployment | DEFERRED | PR #1 remains Draft; linguistic, licensing and product acceptance gates are not satisfied. |

**Final readiness:** partial, engineering-verified research prototype; not release-ready. No accuracy, independent gold, full word segmentation, expert-validated Ukrainian spelling, or complete trie rebuild is claimed. No merge, release, deployment, corpus import or third-party trie redistribution occurred.

## Exact-head continuation closeout — 2026-12-18

- Verified code/documentation starting HEAD: fe29ee5ff34b341085b353937dc9985b0d222d00; active branch: chore/mirror-chinese-base-2026-12-17; base main: afb3501b9a07be1418713617a8c8b1a1512a37ee. The PR branch is 243 commits ahead and 0 behind main.
- Exact-head Quality CI [run #181](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50289369272): **success, all 5 jobs** on fe29ee5ff34b341085b353937dc9985b0d222d00. The verify job completed dependency installation, deterministic generated-data checks, clean wheel/sdist builds and installs, Python tests, corpus/benchmark validators, JS tests, Cantonese IPA/rime/Ukrainian/text tests, production build, benchmark, release checks and browser regressions. Python 3.10, 3.11, 3.12 and 3.13 each report **32 passed**; browser regressions report **67 passed, 1 skipped**.
- Exact-head G2P smoke [run #84](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50289369265): **success** on the same SHA. This is still six fixed NOT_GOLD fixtures / 25 aligned character rows, not an accuracy benchmark.
- PR #1 remains open Draft and unmerged. It is the only open/recent PR found; no review comments were present. The preserved feat/cantonese-end-to-end-benchmark-2026-12-18 and research/gold-corpus-leakage-groups-2026-12-18 branches remain ancestors of the active PR branch (30 and 86 commits behind it respectively); neither was deleted or rewritten.
- The latest source-history re-audit found two post-replacement upstream trie-data updates (2024-08-16 and 2024-09-24) with no source snapshots or generator. This strengthens the reason to keep YUE-011 PARTIAL and not redistribute the trie.
- No local test run is claimed; GitHub Actions is the available authoritative verification. This continuation changes documentation/provenance statements only; no runtime code or data were modified.

### Reconciled Cantonese task ledger

| ID | Work item | Status | Remaining acceptance |
|---|---|---|---|
| YUE-011 | ToJyutping source-data lineage and reproducible build | PARTIAL | Initial pre-trie Rime/OpenCC pipeline is traced; later trie-data updates lack source snapshots and generator. Need current trie source inventory, exact build inputs/encoder/OpenCC version, byte-identical rebuild, and file-level license review. |
| YUE-012 | Experimental browser/Python Han → Jyutping candidates → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | Runtime, source spans, candidates, IPA-first adaptation, uncertainty and abstention are implemented and CI-tested. Primary reading is not adjudicated; lexical word segmentation/prosody is not claimed. |
| YUE-013 | IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Validator, adjudication/leakage gates, segmental PER, exact syllable accuracy, tone accuracy, coverage and malformed-input guards are tested. Gold corpus remains empty; no IPA accuracy score exists. |
| YUE-014 | Ukrainian practical spelling | PARTIAL | IPA-first runtime is wired; independent Cantonese phonetics/Ukrainian orthography review and native-reader evaluation are still required. |
| YUE-015 | JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD smoke fixtures only) | 25 aligned rows match in the fixed smoke artifact; full dictionary/corpus parity is not established. JS 3.1.1 and Python 3.2.0 are separate release lines. |
| YUE-016 | Lexical word segmentation and sentence prosody | PARTIAL | PyCantonese 4.2.0 + Rustling 0.8.0 is a plausible matched-WASM candidate with source offsets, but is not integrated: ~41.2 MB + 1.7 MB wheels plus Pyodide, and the current offline CSP blocks remote loading. Need a product decision on local bundling vs network/CSP changes, actual browser install and Python/browser parity tests, and file-level license review. Sentence prosody/tone sandhi remains unresolved. |
| YUE-017 | Independent IPA gold and accuracy benchmark | BLOCKED | Requires rights-cleared speech/text, two qualified independent annotators, adjudication, explicit IPA convention, and leakage-safe speaker/session/source splits. |
| YUE-018 | Merge/release/deployment | DEFERRED | PR #1 remains Draft; linguistic, data-rights and product acceptance gates are not met. |

**Readiness:** partial, engineering-verified research prototype; not release-ready. The green CI establishes software/build/test integrity and limited smoke parity, not independent pronunciation accuracy, complete trie provenance, lexical segmentation, expert-validated Ukrainian spelling, or legal clearance for third-party data.
### YUE-016 follow-up — segmentation candidate and product constraint

PyCantonese 4.2.0 exposes `segment(text, offsets=True)` and has a matching published WASM wheel pair with Rustling 0.8.0 for Emscripten 4.0.9. The model is trained on HKCanCor/Rime (supervised) and Common Voice/CTCPC (unsupervised refinement). This is a credible candidate, not a verified project integration.

The cost is not hypothetical: the PyCantonese wheel is 41,244,134 bytes, the Rustling wheel is 1,694,642 bytes, and the model file is 34,037,187 bytes. The current Cantonese page blocks remote scripts and all network connections through CSP (`script-src 'self'`, `connect-src 'none'`). A network-loaded Pyodide option would change the offline/privacy contract; a local option would add roughly 43 MB of wheels plus the Pyodide runtime. No such change was made without a product decision.

YUE-016 is therefore **PARTIAL**, not DONE_VERIFIED. Its remaining acceptance is: choose and document the payload/network policy; pin a matched Pyodide/PyCantonese/Rustling set; verify browser installation and Python/browser source-offset parity; measure cold-load size/latency; complete the model/data license inventory; and handle sentence prosody/tone sandhi as a separate evidence-backed work item.
## Final continuation verification — 2026-12-18

- Code/documentation head immediately before this final handoff refresh: `c4f9a59d49d92e30ff628f1ce8082a06a18bf5e5`; branch `chore/mirror-chinese-base-2026-12-17`; base `main` at `afb3501b9a07be1418713617a8c8b1a1512a37ee`; 246 commits ahead, 0 behind.
- Exact-head [Quality CI #184](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50294097112) succeeded with **5/5 jobs**. Python 3.10, 3.11, 3.12 and 3.13 each passed 32 tests; browser regressions passed 67 with 1 skipped; the run also completed wheel/sdist builds, generated-data determinism, JS/Python suites, Cantonese adapters, benchmark/corpus validators, production build and release checks.
- Exact-head [Cantonese G2P smoke #87](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50294097167) succeeded on the same SHA. Its six fixed fixtures remain NOT_GOLD; 25 aligned rows are smoke parity only.
- PR #1 title/body were refreshed to remove stale claims that the text converter and source spans were unfinished. PR #1 remains open Draft and unmerged. The active branch is the only open/recent PR branch; no review comments were found. The previously identified feature and research branches remain preserved.
- This final handoff refresh is documentation-only. No runtime code, data, CSP, dependencies, external network behavior, corpus imports, license selection, merge, release or deployment was changed.

### Final task ledger

| ID | Status | Genuine remaining acceptance |
|---|---|---|
| YUE-011 — ToJyutping current-trie provenance | PARTIAL | Initial Rime/OpenCC pre-trie path traced; later trie updates lack source snapshots/generator. Need current file-level inventory, exact build inputs/encoder/OpenCC version, byte-identical rebuild and data-rights review. Do not redistribute trie. |
| YUE-012 — Experimental Han → Jyutping candidates → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | Browser/Python APIs, source spans, candidates, IPA-first adaptation, unsupported states and abstention are implemented and CI-tested. No gold G2P or word-level accuracy claim. |
| YUE-013 — IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Validator/scorer and guardrails are tested; no independent gold records or IPA accuracy result. |
| YUE-014 — Ukrainian practical spelling | PARTIAL | Independent Cantonese phonetics/orthography expert review and native-reader evaluation remain required. |
| YUE-015 — JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD fixtures only) | 25 smoke rows agree; full dictionary/corpus parity is unverified. |
| YUE-016 — Word segmentation and sentence prosody | PARTIAL | PyCantonese 4.2.0/Rustling 0.8.0 is a technically plausible offset segmenter candidate, but not integrated. Its wheels total ~43 MB plus Pyodide runtime; current offline CSP blocks remote loading. Need payload/network policy, actual browser install, cross-runtime offsets, performance and file-level license review. Prosody/tone sandhi remains separate and unresolved. |
| YUE-017 — Independent IPA gold | BLOCKED | Rights-cleared speech/text, two qualified independent annotators, adjudication, explicit IPA convention and leakage-safe splits are still missing. |
| YUE-018 — Merge/release/deployment | DEFERRED | PR remains Draft; linguistic, corpus, provenance and product acceptance gates are not met. |

**Final readiness:** partial, engineering-verified research prototype; **not release-ready**. Green CI proves software/build integrity and limited smoke parity, not independent pronunciation accuracy, complete current-trie provenance, lexical segmentation/prosody, expert-validated Ukrainian spelling or complete third-party data clearance.

## Deployment decision and exact-head continuation — 2026-12-18

- Rechecked repository default branch: `main` remains at `afb3501b9a07be1418713617a8c8b1a1512a37ee`. The implementation branch before this handoff update was `40a946549b0ac940089a3b4e2ed9eb241a073b13`, 247 commits ahead and 0 behind `main`.
- PR [#1](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/pull/1) is still open, Draft, mergeable, and unmerged. No PR reviews were present. The benchmark and leakage-group research branches remain preserved.
- Exact implementation-head Quality CI [run #185](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50294822701) completed successfully: all 5 jobs, including the main verification job and Python 3.10–3.13 matrix. The verification job completed generated-data determinism, clean wheel/sdist build and install, Python and JavaScript tests, Cantonese corpus/IPA/rime/Ukrainian/text checks, benchmark/acoustic guards, production build, release checks, and browser regressions.
- Exact implementation-head Cantonese G2P smoke [run #88](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50294822785) completed successfully. It remains six fixed NOT_GOLD fixtures / 25 aligned character rows: smoke parity only, not an accuracy benchmark.
- The implementation branch contains `.github/workflows/pages.yml`, `index.html`, and `cantonese.html`. The Pages workflow deploys only after a push to `main` (or manual dispatch). The current `main` does not contain `index.html`, `cantonese.html`, or that workflow; those paths return 404. No successful Pages deployment for this Cantonese implementation was found or verified.
- **Merge/deployment remains BLOCKED, not merely awaiting a button press.** The browser text converter imports `to-jyutping@3.1.1`; the shipped upstream trie has later data updates for which source snapshots and the generator are missing. The project has explicitly documented that current-trie provenance and file-level data rights are unresolved and that the trie must not be redistributed. A public Pages build would ship the browser dependency bundle, so deploying it before resolving that data-rights gate would be unsafe. This is separate from the green engineering CI.
- Other non-deploy blockers remain: no independent IPA gold corpus or pronunciation accuracy score; no independent specialist/native-reader approval of Ukrainian mappings; no full dictionary/corpus parity; no validated lexical segmentation or sentence prosody/tone-sandhi implementation.
- Therefore PR #1 remains Draft and unmerged, and no release or Pages deployment was triggered. This is intentional scope protection, not a failed build. The correct readiness label remains **engineering-verified partial research prototype; not release-ready**.

### Reconciled task ledger at implementation HEAD

| ID | Status | Evidence / remaining acceptance |
|---|---|---|
| YUE-011 — Current ToJyutping trie provenance and rights | BLOCKED for public redistribution (historical lineage PARTIAL) | Pre-trie Rime/OpenCC path traced; later trie snapshots and generator absent. Need source inventory, exact build recipe, byte-identical rebuild, and file-level rights review. Do not ship the current trie until cleared. |
| YUE-012 — Experimental Han → Jyutping candidates → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | Browser/Python APIs, source spans, alternatives, IPA-first adapter, uncertainty and abstention; covered by exact-head CI. Not a validated G2P gold result. |
| YUE-013 — IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Schema, validator, leakage/adjudication gates, metrics and malformed-input tests pass. Gold corpus remains empty. |
| YUE-014 — Ukrainian practical spelling | PARTIAL | Executable IPA-first proposal exists; independent Cantonese phonetic/Ukrainian orthographic review and native-reader evaluation are outstanding. |
| YUE-015 — JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD fixtures only) | 25 aligned smoke rows agree; full dictionary/corpus parity remains unverified. |
| YUE-016 — Lexical segmentation and sentence prosody | PARTIAL | Candidate PyCantonese/Rustling integration not shipped; payload/network/CSP, licensing, browser/Python offsets and prosody evidence remain outstanding. |
| YUE-017 — Independent IPA gold | BLOCKED | Requires rights-cleared audio/text, two qualified independent annotators, adjudication, explicit IPA convention and leakage-safe splits. |
| YUE-018 — Merge/release/Pages deployment | BLOCKED | Public deployment is held until YUE-011 data-rights clearance; linguistic and product acceptance gates also remain open. |

No local tests are claimed. The two named GitHub Actions runs above are the available exact-head verification evidence. This handoff update changes documentation only; it does not alter runtime code, dependency behavior, data, licenses, CSP, or deployment settings.


## License and exact-head reassessment — 2026-12-18

This section supersedes the earlier blanket statement that the ToJyutping trie was categorically blocked from redistribution. The package and identified upstream sources have now been checked directly:

- The locked npm dependency is `to-jyutping@3.1.1`; `package-lock.json` records `BSD-2-Clause`. The upstream `CanCLID/to-jyutping` repository's `package.json` and root `LICENSE` both state BSD 2-Clause and identify the copyright holder as the Cantonese Computational Linguistics Infrastructure Development Workgroup (2024). The package includes its trie in the compiled distribution. BSD 2-Clause permits source and binary redistribution provided the required copyright, conditions and disclaimer are retained/reproduced.
- The known historical pre-trie data path is Rime Cantonese `jyut6ping3.dict.yaml` at pinned commit `5b6d334a878af8cdb180bb48408fae7cf839da1c`; Rime's main dictionary content is CC BY 4.0. CC BY 4.0 permits sharing/adaptation subject to attribution, license link and indication of changes. OpenCC is acknowledged for the historical Traditional-to-Simplified transformation under Apache-2.0. The LSHK Jyutping table is also CC BY 4.0.
- Added `THIRD_PARTY_NOTICES.md` with the BSD 2-Clause notice, upstream attribution, CC BY 4.0 / Apache-2.0 references, exact-provenance caveat, and a clear distinction between project code and third-party data. Both site footers now link to the notices; the Cantonese page identifies the relevant package and upstream licenses.
- The project's non-commercial research purpose is useful context, but it is not itself the source of permission. The relevant permission comes from the upstream licenses and is conditional on compliance with their notices/attribution. This is not a legal opinion.

**Remaining distinction:** the current upstream trie was updated in commits `448624d6092d4573e0b8d252152d550727e56441` and `9b1a4a1977286228f5ebdae595fed656b0b7ee20` without complete source snapshots/generator; the exact encoder and historical OpenCC version are also not pinned. Therefore exact entry-by-entry provenance and byte-identical rebuild remain PARTIAL. This is a reproducibility/provenance limitation; it is not evidence that the published BSD-licensed package is categorically forbidden to redistribute. The dependency can be used under its published terms with the added notices, while no claim is made that every trie entry has been independently traced.

### Updated task ledger interpretation

| ID | Status | Updated acceptance |
|---|---|---|
| YUE-011 — ToJyutping package licensing and current-trie provenance | PARTIAL | Published package license and known upstream license lineage are identified; notices are now included and linked from both pages. Exact later-trie source inventory, encoder/OpenCC version and byte-identical rebuild remain outstanding. |
| YUE-012 — Experimental Han → Jyutping candidates → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | Unchanged; exact-head Quality CI and smoke evidence remain narrow engineering checks, not G2P accuracy. |
| YUE-013 — IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Unchanged; no gold corpus or accuracy result. |
| YUE-014 — Ukrainian practical spelling | PARTIAL | Independent phonetics/orthography expert review and native-reader evaluation remain outstanding. |
| YUE-015 — JS/Python parity | DONE_VERIFIED (six NOT_GOLD fixtures only) | Unchanged; no full corpus parity claim. |
| YUE-016 — Segmentation and sentence prosody | PARTIAL | Candidate integration, payload policy, offsets/parity and prosody evidence remain outstanding. |
| YUE-017 — Independent IPA gold | BLOCKED | Requires rights-cleared recordings/transcripts, two qualified independent annotators, adjudication and leakage-safe splits. |
| YUE-018 — Merge/release/deployment | BLOCKED | No longer blocked by a blanket assumption that BSD/CC-BY data cannot be redistributed. Still blocked by missing independent linguistic acceptance, no gold accuracy evidence, and incomplete current-trie reproducibility/complete source inventory. |

### Verification at this documentation checkpoint

- Quality CI #186: **success, 5/5 jobs** on pre-notice head `5aee3d3527af0882942b18a38f4f1f6ebca4576d`. The verify job completed generated-data determinism, clean wheel/sdist build and install, Python tests, corpus/benchmark validators, JS tests, Cantonese IPA/rime/Ukrainian/text checks, production build, release checks and browser regressions; Python 3.10–3.13 matrix passed.
- Cantonese G2P smoke #89: **success** on the same pre-notice head. Six fixtures remain NOT_GOLD / 25 aligned rows; this is smoke parity only.
- The notice and HTML-footer changes are documentation/presentation only. A fresh CI run on the final post-notice head is required before claiming those latest changes verified.
- PR #1 remains open Draft and unmerged. No merge, release or Pages deployment is performed in this checkpoint. The product remains an engineering-verified partial research prototype, not a validated public service.



## Final verification after license-notice and README reconciliation — 2026-12-18

- Exact tested code/configuration HEAD: `11256af01fc8402430f164ccec352a5a2a86c1a5`.
- Quality CI [run #194](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50343198001): **success, 5/5 jobs**. Python 3.10, 3.11, 3.12 and 3.13 each passed **32 tests**. The verify job passed clean wheel/sdist build and install, Python tests, corpus protocol/validator, JavaScript suite, Cantonese Jyutping/IPA, 60-rime reference matrix, IPA-first Ukrainian proposal, full-text converter, IPA benchmark guards, deterministic generation, production build, release checks and browser regressions (**67 passed, 1 skipped**).
- The newly added `validate:third-party-notices` check passed before build and after build: repository-root and `public/` notices match exactly; both HTML pages link to them; the production bundle contains the complete notice. The Python wheel also contains a third-party notice, as asserted by the clean-wheel CI check.
- Exact-head Cantonese G2P smoke [run #97](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50343198179): **success**. Six fixed fixtures remain NOT_GOLD / 25 aligned rows; this is limited engine smoke parity, not pronunciation accuracy.
- The root README has now been reconciled: stale instructions claiming the test suite only validates Mandarin were removed; it now describes the separate Cantonese test coverage and the real remaining acceptance gates. It links the third-party notices.
- The tested head above includes the executable notice validator, npm script, CI checks, public notice copy and HTML links. Subsequent commits in this continuation are documentation-only (README and this handoff/audit refresh); a new exact-head CI run is expected for the final documentation SHA.
- PR #1 remains open Draft and unmerged. No local tests are claimed. No release, merge or Pages deployment was triggered.

### Final task ledger

| ID | Status | Evidence / remaining acceptance |
|---|---|---|
| YUE-011 — ToJyutping license and current-trie provenance | PARTIAL | The pinned `to-jyutping@3.1.1` BSD-2-Clause license and known Rime CC BY 4.0 / historical OpenCC Apache-2.0 lineage are recorded; notices are synchronized, linked and verified in the production bundle. Exact later-trie source inventory, encoder/OpenCC version and byte-identical rebuild remain incomplete. |
| YUE-012 — Experimental Han → Jyutping candidates → IPA → Ukrainian path | DONE_VERIFIED (experimental scope) | Browser/Python APIs, source spans, alternatives, IPA-first adapter, uncertainty and abstention pass exact-head CI. No independent G2P accuracy claim. |
| YUE-013 — IPA benchmark protocol/scorer | DONE_VERIFIED (protocol only) | Schema, validator, leakage/adjudication gates, metrics and malformed-input tests pass. Gold corpus remains empty. |
| YUE-014 — Ukrainian practical spelling | PARTIAL | Executable proposal exists; independent Cantonese phonetic/Ukrainian orthographic review and native-reader evaluation remain outstanding. |
| YUE-015 — JS/Python ToJyutping parity | DONE_VERIFIED (six NOT_GOLD fixtures only) | 25 aligned smoke rows agree in the fixed artifact; full dictionary/corpus parity is not established. |
| YUE-016 — Lexical segmentation and sentence prosody | PARTIAL | Candidate integration is not shipped; payload/network/CSP, cross-runtime offsets and prosody evidence remain outstanding. |
| YUE-017 — Independent IPA gold | BLOCKED | Requires rights-cleared speech/text, two qualified independent annotators, adjudication, explicit IPA convention and leakage-safe splits. |
| YUE-018 — Merge/release/Pages deployment | BLOCKED | Not blocked by a blanket claim that the identified BSD/CC-BY dependencies cannot be redistributed. Still blocked as a validated public service by absent independent IPA gold/accuracy, specialist Ukrainian acceptance, broader parity and unresolved complete trie reproducibility/product acceptance. |

**Readiness:** engineering-verified partial research prototype; not release-ready. The green CI proves the implemented code and build pipeline, not independent Cantonese pronunciation accuracy, lexical segmentation, sentence prosody or accepted Ukrainian orthography.


## Final branch closeout — 2026-12-18

- Final tested implementation/configuration HEAD: `501bdfcd9774e73c8243c2417d705cd8892fd5b0`.
- Exact-head Quality CI [run #197](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50343907881): **success, 5/5 jobs**. Python 3.10–3.13 each passed 32 tests; the main verify job passed clean wheel/sdist, Python and JS suites, Cantonese adapter/rime/Ukrainian/text tests, corpus/benchmark validators, notice validation and production-bundle notice check, deterministic generation, production build, release constraints and browser regressions.
- Browser regression result on that head: **67 passed, 1 skipped**. Exact-head Cantonese G2P smoke [run #100](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50343907883): **success**; six NOT_GOLD fixtures / 25 aligned rows, no accuracy scoring.
- PR [#1](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/pull/1) remains open Draft and unmerged. The branch is **267 commits ahead, 0 behind** `main`; no branches were deleted or rewritten.
- This closeout is documentation-only; the tested implementation/configuration head above is unchanged. No local tests are claimed, no merge/release was performed, and no Pages deployment is claimed.
- The next genuine blockers remain independent IPA gold/adjudication, expert/native-reader acceptance of Ukrainian mappings, broader JS/Python corpus parity, lexical segmentation/prosody, and complete current-trie source rebuild/provenance. The project remains an engineering-verified partial research prototype, not release-ready.

