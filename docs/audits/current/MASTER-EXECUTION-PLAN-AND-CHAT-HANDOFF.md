> **Historical / superseded scope notice (2026-12-19):** this document is the original Mandarin/Pinyin execution plan inherited from the source repository. It is retained for historical evidence only and is not the active product plan or acceptance contract for Cantonese. The active product is Hong Kong Cantonese → Jyutping → IPA → Ukrainian. Use [the current Cantonese handoff and task ledger](./CANTONESE-POST-MERGE-HANDOFF-2026-12-18.md), [Cantonese architecture](../../ARCHITECTURE.md) and [Cantonese product requirements](../../PRODUCT-REQUIREMENTS.md) for current work.

# Master execution plan — Chinese-to-Ukrainian transcription
**Audit snapshot:** 2026-10-20 (release-readiness and IPA traceability pass)  
**Repository:** https://github.com/ClippyFirst/chinese-for-ukrainians  
**Reference branch:** `main`  
**Audit baseline SHA:** `69cb29ffcdf53fc67f3d08609613b08d92d3e6a4`. See [release-readiness audit](../../RELEASE-READINESS-AND-IPA-TRACEABILITY-2026-10-20.md). Subsequent commits add independent Pinyin cases, release-gate checks and audit documentation; verify CI on the latest resulting SHA before marking those additions as passing.  
**Purpose:** auditable continuation plan. Statuses reflect evidence observed during this pass, not assumptions.

## Status vocabulary
Use only `TODO`, `IN_PROGRESS`, `BLOCKED`, `DONE_VERIFIED`, `DEFERRED`, `NOT_APPLICABLE`. `DONE_VERIFIED` requires a named evidence artifact or command result.

## Findings at baseline
- `package.json` exists and defines `validate:data`, `generate:data`, `test`, `test:browser`, `benchmark`, `check:release`, `audit:ipa:uw`, `audit:ipa:uw:check`, and `build`.
- README describes the release as public beta / research preview and links to IPA adjudication, publication readiness, methodology and release docs.
- `docs/IPA-LITERATURE-BASED-ADJUDICATION-CLOSEOUT-2026-10-19.md` exists; literature-based broad-IPA release criterion is explicit. It does not claim universal narrow-phonetic accuracy.
- `docs/PUBLICATION-READINESS-2026-10-18.md`, `docs/RELEASE-CHECKLIST.md`, `docs/IPA-SCIENTIFIC-VERIFICATION-CLOSEOUT-2026-10-19.md`, `docs/IPA-CONVENTION-DECISION-2026-10-18.md`, `docs/QA-PLAN.md`, `docs/ARCHITECTURE.md`, `docs/PHONETIC-REPRODUCIBILITY.md`, `docs/USER-GUIDE.md`, `docs/IPA-FINAL-CLASS-ADJUDICATION-2026-10-18.md`, and `docs/PHONETIC-SOURCE-LEDGER-2026-10-18.csv` were fetched and inspected.
- Exact requested paths `docs/audits/current/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md`, `docs/audits/current/PUBLICATION-READINESS-2026-10-18.md`, `docs/audits/current/IPA-LITERATURE-BASED-ADJUDICATION-CLOSEOUT-2026-10-19.md`, root `RELEASE-CHECKLIST.md`, and root `CITATION.cff` returned 404. The relevant audit documents are under `docs/`; the release checklist is `docs/RELEASE-CHECKLIST.md`. `CITATION.cff` was not found at repository root.
- `LICENSE` is MIT, with copyright line “Copyright (c) 2026 The Clippy First”.
- Read-only parse of current `zh-in-ua.csv` on `main`: 421 data rows, 421 unique Pinyin keys, 0 duplicate keys; blank counts are 1 in `Кірносова`, 1 in `Кірносова—Цісар`, and 10 in `НАНУ`. The `ten` row is `; ; тень`; `yo` and the listed NANU coverage gaps remain blank in that column. This confirms CSV counts, not the correctness of each phonetic value or source-image transcription.
- The latest commit's combined status endpoint is empty, but direct GitHub Actions API inspection found a successful **Quality checks** run on the exact latest SHA: [run 39482425883](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39482425883). The `verify` job reports success for `npm test`, acoustic-pipeline input guards, `npm run build` (which runs data validation and mapping generation), `npm run check:release`, browser installation, and `npm run test:browser`.
- The exact latest SHA also has a successful GitHub Pages deployment: [run 39482425963](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39482425963), including successful build and deploy jobs.
- A local `git clone` attempt could not resolve `github.com` from this runtime, so no independent local command transcript was produced. The optional `npm run benchmark` is not a step in the quality workflow and remains unexecuted.
- Live page inspection is still unverified: the direct page fetch was inaccessible and the available Firecrawl account reported insufficient credits. Do not infer visual/mobile correctness from successful deployment alone.

## Current release-readiness findings (2026-10-20)
- Open PR #5 is stale and conflicts with main (`mergeable_state=dirty`); do not merge as part of this audit. Its markup omits `#result-ipa`, so any reconciliation must preserve the current IPA result element or update the UI code in a tested manner.
- The conversion chain is documented in `docs/RELEASE-READINESS-AND-IPA-TRACEABILITY-2026-10-20.md`: Ukrainian outputs are looked up directly from base-Pinyin keys in three independent CSV columns; they are not generated from IPA.
- The independent lexical Pinyin fixture and test were added; their results remain pending until the current-main CI run completes.
- The audited `package-lock.json` contains an empty `packages` object, so lockfile-based clean-install reproducibility is not closed. Do not switch CI to `npm ci` before repairing it.
- Root MIT is not a blanket license for source data; source-rights review remains open. Public metadata identifies `pinyin-pro@3.29.4` as MIT and `@pinyin-pro/data@1.3.1` as ISC; review included dictionary data provenance too. Do not invent citation author metadata for `CITATION.cff`.

## Prioritized task register

| ID | Priority | Task / evidence of problem | Status | Dependencies | Acceptance criteria | Verification evidence |
|---|---|---|---|---|---|---|
| C2U-001 | P0 | Recover the authoritative execution plan and handoff. Expected audit-folder path returned 404; no equivalent plan found at two common paths. | DONE_VERIFIED | — | A durable plan and handoff are committed and linked from each other. | This file and `docs/audits/current/CHAT-HANDOFF.md`; commit URL to be added after commit. |
| C2U-002 | P0 | Establish current-HEAD quality status, including the independent Pinyin corpus and generated-file drift check. | IN_PROGRESS | — | Data validation/generation, unit/integration tests, acoustic input guards, production build, generated mapping drift check, benchmark, release constraints and browser regression checks pass on the exact main SHA. | Baseline SHA `69cb29ffcdf53fc67f3d08609613b08d92d3e6a4` passed [Quality run 39484629325](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39484629325). New tests and CI steps were committed after that baseline; latest-head status must be checked before marking done. The audit baseline also exposed an incomplete `package-lock.json`, so clean-install reproducibility remains open. |
| C2U-003 | P0 | Verify current public deployment and production UI. | IN_PROGRESS | C2U-002 | Homepage and methodology load; critical controls work; no console/runtime failures; check Chromium and 320/360/390/430px viewports. | Deployment passed for baseline SHA `69cb29ffcdf53fc67f3d08609613b08d92d3e6a4`: [Pages run 39484629491](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39484629491). This proves build/deploy only; manual live visual/mobile smoke test remains unverified. |
| C2U-004 | P1 | Citation metadata absent at root: `CITATION.cff` fetch returned 404. | TODO | confirm credited author(s), ORCID if intended, title, repository URL, license and version | Valid CFF metadata with no invented author identifiers; GitHub citation parser accepts it. | `CITATION.cff`, validator output and commit. |
| C2U-005 | P1 | Confirm release metadata and licensing scope. | DONE_VERIFIED | C2U-004; source/license inventory | Explicitly separate owner-authored CSV rights, project-code MIT, and bundled upstream dependency notices. | Owner confirms `zh-in-ua.csv` is their original work and authorizes inclusion; CSV is not forced under MIT. Python wheel contains the project LICENSE and full ISC notice for the generated `@pinyin-pro/data` character map. PR #52 / Quality run 42466148142. |
| C2U-006 | P1 | Verify release reproducibility and tags. Current package version is 0.1.0; no release/tag/Zenodo evidence checked yet. | TODO | C2U-002, C2U-004, C2U-005 | A version can be rebuilt from a clean checkout; release notes describe scope and limitations; no claim of release/DOI until confirmed. | Reproducibility transcript, tag/release URL if created, artifact checksum. |
| C2U-007 | P1 | Confirm methodology/source links and public limitations remain consistent with the implementation. Audits contain settled choices and caveats; runtime test results are not yet observed. | IN_PROGRESS | C2U-002, C2U-003 | No unsupported universal narrow-IPA claim; neutral tone, tone sandhi, polyphony and Ukrainian-system independence explained accurately. | Source files, relevant tests, manual review record. |
| C2U-008 | P1 | Audit 421-row CSV and all source-specific blanks/edge keys. | IN_PROGRESS | C2U-002 | Counts match source; no silent cross-system fallback; edge keys `ten`, `yo`, standalone `o` reviewed against primary evidence or explicitly left unresolved. | Direct `zh-in-ua.csv` parse: 421 rows/unique keys, zero duplicate keys, blank counts 1/1/10 across the three system columns. `docs/REFERENCE-INVENTORY-EXCEPTIONS-2026-10-18.md` documents source-coverage context; primary-page image verification remains outstanding for some rows. |
| C2U-009 | P2 | Add a reproducible methodological paper/note. Working title: “Chinese-to-Ukrainian Transcription: A Literature-Based IPA Convention and Comparative Implementation”. | TODO | C2U-002, C2U-007, C2U-008 | Report method, sources, competing analyses, limits, test protocol and reproducible outputs; no claims of submission/publication without proof. | Versioned manuscript and build/test appendix. |
| C2U-010 | P2 | Zenodo archival preparation. | TODO | C2U-004, C2U-006 | Release metadata, license, authorship and immutable version are correct; archive only after actual release; DOI is reported only after issuance. | Zenodo record URL and archived version checksum. |
| C2U-011 | P2 | Improve audit discoverability. Older IPA audit and final literature-based closeout have different wording/status; README says later closeout supersedes stricter audit for release criterion. | DONE_VERIFIED | — | Supersession is explicit and links resolve. | README and both closeout documents fetched successfully. |

## Scientific constraints that must remain invariant
- Use the agreed literature-based **broad IPA** criterion for the beta/research-preview; do not claim universal narrow phonetic accuracy or independent acoustic validation.
- Keep lexical/citation tones separate from tone sandhi and connected speech. Neutral tone has no universal fixed contour in this tool.
- Pinyin depends on the pinned engine and its lexicon/context; rare words, names and polyphonic characters can need manual checking.
- The three Ukrainian systems remain independent. Blank cells are preserved and never borrowed from another system.
- Test fixtures demonstrate implementation consistency, not linguistic truth.
- Reopen settled IPA choices only on direct contradictory evidence or reproducible implementation defects.

## Next exact actions
1. Required current-HEAD CI gates are verified green; do not rerun them unless code changes or a failure is reported. Optional benchmark `npm run benchmark` remains unexecuted because this runtime cannot resolve `github.com` for a local clone.
2. Complete the live Pages homepage/methodology smoke test and visual/mobile review (320/360/390/430px); deployment success alone is not a visual QA result.
3. Confirm credited author(s), title, version, repository URL, license scope and ORCID only if supplied/verified; then create and validate `CITATION.cff`.
4. Complete file-level license/source-data provenance review; do not imply third-party source material is relicensed under MIT.
5. Continue CSV blank-cell/edge-key audit and release reproducibility; do not create a release or DOI without an actual tagged release/archive.


## Execution update — 2026-10-21

**Verified starting main SHA:** `da995aa58936f5f9f72796fa32a0feaeb38b3847` (commit message: `docs: confirm CI after generated map repair`).

### Current-head verification
- GitHub Actions Quality checks run [39495006696](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39495006696) completed successfully on exactly `da995aa58936f5f9f72796fa32a0feaeb38b3847`.
- The job explicitly passed dependency installation, unit/integration tests, acoustic-pipeline input guards, production build, generated mapping determinism, conversion benchmark, release constraints, browser installation, and browser regression tests. This is CI evidence; it is not an independent local reproduction transcript or live production visual QA.
- A fresh local clone attempt failed before checkout with `Could not resolve host: github.com`. No local npm commands are claimed as run in this session.
- `package-lock.json` remains invalid for clean-install reproducibility: its complete content is only `{ "name": "chinese-for-ukrainians", "lockfileVersion": 3, "requires": true, "packages": {} }`. Do not switch CI to `npm ci` and do not fabricate a dependency graph. Acceptance: regenerate it with Node/npm and registry access, then verify `npm ci`, all test/build/release commands, and generated-file drift on a clean checkout.

### Current task ledger
- C2U-002 current-head CI gates: `DONE_VERIFIED` for the workflow checks listed above on the exact SHA; clean-install reproducibility remains a separate open gate.
- C2U-003 deployment: CI deploy status must be matched to the current SHA, but live homepage/methodology interaction and 320/360/390/430px visual QA are still `TODO`; deployment success alone does not satisfy them.
- C2U-004 citation metadata: `BLOCKED` pending maintainer-confirmed authorship/title/version details. Do not add `CITATION.cff` with guessed identity or version metadata.
- C2U-005 source/data rights: `DONE_VERIFIED`; owner confirms the CSV is original and authorizes inclusion; code and dataset rights are separated, and the bundled upstream script map carries its full ISC notice.
- C2U-008 CSV and independent systems: existing fixture/test and build validation passed in CI. CSV structure counts previously audited (421 unique Pinyin keys, no duplicates; blank values remain in each independent column). Linguistic correctness and unresolved blank-cell source coverage are not proven by structural tests; never cross-fill.
- PR #5 remains open and is not merged. Its design direction can be reviewed separately, but it is not a release-gate fix; preserve current `#result-ipa` markup and do not merge without rebasing and running the full browser suite.

### Blockers and stop condition
The available connector can inspect and commit GitHub files, but this runtime cannot resolve GitHub for local clone/install, and no live browser is available here for deployed visual QA. Rights clearance and verified citation metadata require evidence/maintainer input, not guesswork. Keep the product at public beta / research preview; no release tag, DOI, stable-release claim, or universal narrow-IPA claim is justified by this pass.


### Deployment SHA reconciliation — 2026-10-21 follow-up
- GitHub Pages workflow run [39495006330](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39495006330) completed successfully on the same current-main SHA `da995aa58936f5f9f72796fa32a0feaeb38b3847` as Quality checks run 39495006696. This verifies build/deploy alignment, not rendered UI quality.
- Attempts to open the deployed homepage and `methodology.html` through the available web inspection surface were inaccessible; local network/DNS also blocks a fresh clone. Production smoke/visual review therefore remains `BLOCKED` in this environment, acceptance still requires an actual browser at 320/360/390/430px plus keyboard/focus/core-action checks.
- The audit continuation branch is `audit/complete-release-gates-2026-10-21`; its current head after these documentation-only updates is recorded in the final handoff. No application/data code was altered in this branch.


### Follow-up UI evidence — 2026-10-21
- **Resolved on current main, `DONE_VERIFIED` by source/test inspection (not a fresh local run):** `src/styles/main.css` already defines `[hidden] { display: none !important; }`. `tests/browser/converter.spec.js` checks empty/results/issue-state visibility and clear-state behavior. Do not create a duplicate fix; CI run 39495006696 passed the browser regression suite on the same main SHA.
- **PR #5 remains blocked from merge:** its current head `b8c65587822e7b466d05964eef5b412a115eba83` has no `#result-ipa` in the proposed index diff and removes the main-page methodology navigation. Current-main browser tests require both. GitHub reports `mergeable=false`. Acceptance for reuse: rebase onto current main, restore the IPA result and methodology link, then pass all unit/data/build/release/browser gates; do not merge the stale PR as-is.
- These findings update the task ledger; they do not constitute local test execution, deployed visual QA, lockfile repair, or source-data rights clearance.


### Final continuation checkpoint — 2026-10-21
- Dedicated branch: `audit/complete-release-gates-2026-10-21`.
- Last pre-checkpoint commit before this note was `88c50833dfbe37f84fe28f511e6fb5d750470553`. The exact live branch head is exposed by [PR #25](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/25); later handoff/checkpoint commits follow that SHA.
- Compare against current `main` SHA `da995aa58936f5f9f72796fa32a0feaeb38b3847`: documentation-only changes in the two canonical audit/handoff files; no app, generated data, dependency manifest, or lockfile edits.
- No CI workflow runs or combined commit statuses are present for the continuation head at the time of this check. The successful Quality/Pages runs cited above apply to current `main`, not this documentation branch.
- Stop condition remains evidence-limited: lockfile/clean-install, live visual QA, source-data rights and citation metadata are still open. Do not claim release-ready.


### Independent read-only CSV structure recheck — 2026-10-21
- Fetched current-main `zh-in-ua.csv` through the GitHub contents API (blob SHA `1d95758cd96b2d9ba6540902ce41d78dd647f1b3`) and parsed its semicolon-delimited quoted rows in a standalone read-only check.
- Result: 421 data rows, 5 columns, 0 malformed-width rows, 0 empty Pinyin keys, 421 unique keys, 0 duplicate keys. Blank cells remain 1 in `Кірносова`, 1 in `Кірносова—Цісар`, and 10 in `НАНУ`.
- This is a structural recheck only, not a run of the repository's validator, a review of all phonetic values, source-image verification, or permission clearance. Existing CI run 39495006696 remains the authoritative current-main evidence for the repository's automated validation/build/browser gates.




## Final continuation status — 2026-10-21 (verified after merge)

- **Starting main SHA:** `da995aa58936f5f9f72796fa32a0feaeb38b3847`.
- **Verified application/dependency release commit:** `6e4de5f290d14d3c19ca4c7849291f965964bfb9`. The subsequent documentation-only main snapshot `fe382a320ced01c361f8fee7b383bf2e1462fc8d` also passed Quality [39599788240](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39599788240) and Pages [39599787730](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39599787730).
- PR #25 merged the canonical release-gate handoff. PR #27 merged the npm-generated lock graph and switched Quality and Pages to `npm ci`; PR #26 was closed as superseded. PR #5 remains open and was not merged because its UI diff removes required IPA output and methodology navigation.
- **Exact final PR-head verification:** Quality run [39598891161](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39598891161) succeeded with `npm ci`, unit/integration tests, acoustic input guards, production build/data validation and generation, generated mapping drift, benchmark, release constraints, browser installation and browser tests.
- **Post-merge verification:** Quality run [39599148938](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39599148938) and GitHub Pages deployment [39599148935](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/39599148935) both succeeded on the same main SHA `6e4de5f290d14d3c19ca4c7849291f965964bfb9`.
- Lockfile gate: `DONE_VERIFIED`. The committed lockfile is npm-generated (lockfile v3, 46 package entries); both CI and Pages use `npm ci`. No dependency versions or integrity hashes were manually fabricated.
- Remaining gates: manual production visual QA at 320/360/390/430px and keyboard/focus/core-action checks; source-by-source third-party rights clearance; verified citation metadata. These are not established by green CI.
- CSV structural recheck: 421 data rows, 421 unique Pinyin keys, no duplicate/empty keys or malformed-width rows; blank cells remain 1/1/10 across the three Ukrainian mapping columns. This does not certify every phonetic value.
- Keep the product at public beta/research preview until evidence supports stronger publication claims. No stable release, DOI, release tag or universal narrow-IPA claim was made.


## Design-system redesign continuation — 2026-10-22

### Task ledger

| ID | Task | Status | Evidence / acceptance |
|---|---|---|---|
| UI-REDESIGN-001 | Define a shared, repository-specific redesign contract before changing visuals. | DONE_VERIFIED | Added `docs/DESIGN-REDESIGN-BRIEF-2026-10-22.md` covering product invariants, visual direction, responsiveness, accessibility, skill-role mapping and verification gates. |
| UI-REDESIGN-002 | Reconcile design-system documentation with the actual shipped UI. | DONE_VERIFIED | Updated `docs/DESIGN-SYSTEM.md` to retain and document the IPA panel, speech control, methodology navigation, copy actions, uncertainty states and all three equal Ukrainian systems. README links the brief. |
| UI-REDESIGN-003 | Refine visual implementation without changing conversion/data behavior. | PARTIAL | Moved the new visual rules into `src/styles/redesign.css`, loaded after the base styles on both converter and methodology pages, leaving `src/styles/main.css` identical to `main`. Added `tests/browser/design-system.spec.js` for core token contrast, equal result-card weighting, one-column stacking/no overflow at 320/360/390/430 px, and shared methodology styling. Run #331 passed the earlier 38-test browser suite and run #332 passed 38/38 tests after the expanded 320/360/390/430 px layout assertions in commit `b47e1caa9342fddd1fafed5427328f8a0cb98cca`. Converter logic, CSV, generated map and runtime dependencies remain unchanged. Visual screenshot QA remains blocked. |
| UI-REDESIGN-004 | Run exact-head automated and visual release checks. | PARTIAL | Run #332 passed all checks, including 38/38 browser tests, on code commit `b47e1caa9342fddd1fafed5427328f8a0cb98cca`; run #333 passed on documentation-only commit `a4d28ffb88db1cf92641b525ff1122ba3562f4b7`. Run #335 then passed all workflow steps, including 38 browser tests, on branch head `fe71f0ce042e67af6d9d8d9b01d9a6e8b4602213`. The latest QA document now consolidates that evidence. The new documentation-only follow-up commit will trigger another CI run; check it before final handoff. Local clone/browser execution failed because this environment cannot resolve `github.com`. Visual screenshot review remains blocked: the available Firecrawl account reported insufficient credits, so no screenshot was captured. Acceptance: exact-head CI green plus real browser review at 320/360/390/430 px and desktop. Do not infer visual correctness from CSS inspection. |

### Branch and review

- Dedicated branch: `feat/design-system-redesign-2026-10-22`.
- Draft PR: [#30 — design: refine the transcription workspace visual system](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/30).
- PR #5 was inspected but not merged: its base is far behind current main and its diff removes the required IPA result and methodology navigation. Do not merge it as-is.
- The five named design skills were applied as role-specific review lenses; the repository/tool environment did not confirm separate installation or execution of all five skill packages. This is not reported as five actual tool runs.
- A lightweight read-only stylesheet syntax sanity check found balanced braces, no premature closing brace, no unclosed quote/comment, and the required `[hidden] { display: none !important; }` guard. This is not a CSS parser, browser test, accessibility audit, or visual screenshot verification.

### Remaining acceptance criteria

1. Run #335 passed all defined workflow gates, including 38/38 browser tests, on branch head `fe71f0ce042e67af6d9d8d9b01d9a6e8b4602213`. A later documentation-only commit reconciles `design-qa.md`; verify its CI before final handoff. Remaining product acceptance is rendered visual review, blocked by unavailable screenshot tooling/credits.
2. Inspect the rendered homepage at desktop and 320/360/390/430 px. Exercise empty/results/issue states, script selection, independent tone switches, example, clear, copy, speech and methodology navigation.
3. Check keyboard-only use, visible focus, contrast, reduced motion, long/mixed-script content, browser console and page overflow.
4. Fix any concrete failures and rerun the affected checks before removing the BLOCKED/PARTIAL statuses.

No release claim or production deployment claim is made by this branch.

### Follow-up update — stylesheet separation and design regression tests

- Added `src/styles/redesign.css` as a separate design layer and linked it after existing styles on `index.html` and `methodology.html`. This avoids appending another 370-line override block to the existing minified base stylesheet.
- Restored `src/styles/main.css` to the exact content currently on `main`; the converter's base styling and component rules remain untouched.
- Added `tests/browser/design-system.spec.js`: checks WCAG AA contrast (4.5:1 threshold) for core token pairs, confirms the primary action's computed colors, checks equal widths for the three Ukrainian system cards on desktop and their one-column stacking/no overflow at 320/360/390/430 px, and checks that shared tokens load on the methodology page. Run #331 passed the earlier 38-test suite; run #332 then passed the expanded assertions (38 passed, 0 failed). The subsequent documentation-only commit `a4d28ffb88db1cf92641b525ff1122ba3562f4b7` passed run #333.
- Extended `docs/QA-PLAN.md` to register these design-specific browser gates.
- Independent offline calculation of the specified token contrast pairs: ink/paper 16.04:1; muted/paper 5.27:1; accent/paper 8.87:1; white/accent 9.93:1; warning/warning-surface 5.83:1. This validates only those color pairs, not every rendered text element.
- A static brace/quote/comment sanity scan of `src/styles/redesign.css` passed. This is not a standards-compliant CSS parse and does not replace browser execution.
- Latest recorded candidate before the next commit: `97b25b573caeac6b533c19adbc6fbced0c7fdf81`. Re-read the PR head before using this SHA as current; later documentation/metadata commits may change it.


### Visual QA gate — 2026-10-22

- Added root `design-qa.md` with `final result: blocked`. The repository has a written design contract but no pixel-specific source mockup. Local browser access is unavailable due GitHub DNS failure; the available Firecrawl screenshot request could not run because the connected account reported insufficient credits. Code review and color-ratio calculations are not a substitute for visual QA.
- CI run #331, candidate `958d75488fcedb3a5298763a419e081ae16b188a`: all checks completed successfully, including Playwright (38 passed, 0 failed). This predates the expanded mobile-width layout assertions. CI run #332 on code commit `b47e1caa9342fddd1fafed5427328f8a0cb98cca` completed successfully, including the expanded Playwright checks (38 passed, 0 failed). CI run #333 passed on documentation-only commit `a4d28ffb88db1cf92641b525ff1122ba3562f4b7`; CI run #335 also passed all 38 browser tests on later branch head `fe71f0ce042e67af6d9d8d9b01d9a6e8b4602213`. Subsequent commits update only QA/handoff documents, not implementation or tests.
- After this documentation commit, re-read the PR head and verify the latest CI run rather than reusing results from the earlier SHA.


## Repository hygiene and documentation consolidation — 2026-10-23

**Starting main SHA:** 36cb27b3fd4b46b37ed1735269f5ebb3a7b28cc4.  
**Dedicated branch:** chore/repository-hygiene-docs-2026-10-23.

### Task ledger

| ID | Task | Status | Evidence / acceptance |
|---|---|---|---|
| DOC-HYGIENE-001 | Make README a concise entry point and document actual output architecture. | IN_PROGRESS until exact-head CI | README now links to docs/INDEX.md and states that IPA and Ukrainian outputs are parallel; Ukrainian values are looked up from independent CSV columns. |
| DOC-HYGIENE-002 | Establish one documentation index and remove duplicate end-user guide. | IN_PROGRESS until link check | docs/INDEX.md maps canonical docs by purpose; docs/USAGE.md duplicated docs/USER-GUIDE.md and is removed after checking both contents. The IPA limitation remains documented in USER-GUIDE.md. |
| DOC-HYGIENE-003 | Move design QA evidence into the canonical audit area and reconcile stale status text. | IN_PROGRESS until link check | Design QA is moved to docs/audits/current/DESIGN-QA-2026-10-22.md; dated workflow results remain historical and do not prove current branch CI. |
| DOC-HYGIENE-004 | Reconcile QA plan, roadmap and release checklist with current scope. | IN_PROGRESS until exact-head CI | Documents now describe checks and acceptance criteria rather than implying old CI results certify the current SHA. |
| DOC-HYGIENE-005 | Remove only artifacts proven duplicate or misplaced. | IN_PROGRESS until tree check | Remove duplicate docs/USAGE.md and relocate root design-qa.md; retain dated phonetic audits, source ledgers, differential CSV, acoustic scripts, test fixtures, generated map and historical plans because they provide evidence, test coverage, build inputs or decision provenance. |

### Verified facts and invariants

- Current PR disposition (2026-10-23): PR #32 header alignment, PR #33 repository hygiene, PR #34 IPA-keyed adapters, and PR #35 documentation closeout are merged. PR #5 is closed as superseded without merging; its branch is preserved because its proposed index removes the required IPA result and methodology navigation. Earlier mentions of PR #5 as open are historical audit notes.
- src/generated/transcription-map.js is build output regenerated from zh-in-ua.csv, not an obsolete artifact.
- The 403-key UW differential, phonetic source ledger, dated IPA adjudication notes, and research/ipa-acoustic directory are evidence assets; dates and non-runtime status do not make them unused.
- No linguistic mappings, source CSV values, IPA conventions, runtime application code, dependency versions, generated mapping, or deployment configuration are intentionally changed by this documentation cleanup.

### Remaining blockers

1. **IPA adapter boundary:** implemented in merged PR #34. Runtime Ukrainian lookup now uses segmental IPA keys with source provenance and a collision guard. Remaining phonetic evidence work is tracked separately in C2U-IPA-009; the adapter change does not prove every IPA or Ukrainian value correct. Edge-form decision (2026-10-23): `ê` and `yo` now have explicitly documented broad-IPA conventions; `hm` and `hng` are deliberately out of ordinary supported syllable scope until direct phonetic evidence is available.
2. **Source-data rights:** MIT code licensing does not establish rights for every third-party source/dataset.
3. **Manual QA:** automated browser tests do not establish complete screen-reader, physical speech-output, or clipboard-permission behavior.
4. **Uncertainty corpus:** add a stable rare/unresolved-form fixture only when a source-grounded example is available.
5. **Citation metadata:** do not add author/ORCID fields without verified attribution.
6. **Exact-head acceptance:** run the Quality workflow for this branch; historical run #353 is not a substitute.

### Verification record

The GitHub repository interface was used to inspect the current tree, package scripts, README, master/handoff, QA plan, roadmap, release checklist, duplicate user guide and design QA record. No local clone or shell runtime was available, so no local npm command is claimed as executed. Verify internal links and the final branch's Quality workflow before merge.

**Disposition:** documentation/repository-hygiene change only, not a product release. Keep public beta / research preview status.


## IPA-first adapter implementation — 2026-10-23

| ID | Task | Status | Acceptance evidence |
|---|---|---|---|
| C2U-IPA-007 | Inventory audit of IPA key coverage and collisions | DONE_VERIFIED | Quality run #40010524093: 421 aliases, 417 supported keys, 4 unsupported, 0 collision groups; structural finding only, not a phonetic accuracy claim. |
| C2U-IPA-008 | Route Ukrainian output through IPA-keyed adapters | DONE_VERIFIED | PR #34 merged as `21b3e440fa8631a82273802f1880e31c9e8f7135`. Quality run #40012228389 passed 72 tests and all configured gates on the code-identical PR head; exact-main-SHA Quality run #40012724723 passed all configured checks. |
| C2U-IPA-009 | Adjudicate marginal/unsupported forms | DONE_VERIFIED | PR #38 merged as `fba393964757459df4bd6d7c435fe7b99c8b9286`. Quality run [#40019246182](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40019246182) passed on tested head `bc3d3088f3ef4158b9159a48fb6e80e219b4cc7a`, including unit/integration tests, deterministic inventory audit (421 aliases; exactly 2 unsupported: `hm`, `hng`; zero IPA-key collisions), production build, release constraints, browser regression tests and QA artifacts. `ê → ɛ`; `yo → jɔ` as a stated broad-IPA convention; `hm`/`hng` intentionally unsupported due insufficient phonetic evidence. This closes the implementation task, not narrow-acoustic accuracy or source-image verification of legacy Ukrainian cells. |
| C2U-LIC-010 | Rights for distributed data and third-party map | DONE_VERIFIED | Owner-authorized original CSV; project code remains MIT; bundled `@pinyin-pro/data@1.3.1` map carries the full ISC notice in wheel. This closes the distributed-artifact scope; cited publications are references, not relicensed content. |
| C2U-QA-011 | Manual assistive-technology/device QA | BLOCKED | Screen-reader, physical speech-output and clipboard-permission tests need a real device/browser session. |

The IPA adapter migration retains the Pinyin-keyed CSV as the editable evidence source. Runtime output lookup now uses the segmental IPA key and carries source-row/Pinyin provenance. Unsupported IPA keys remain unresolved. Do not describe this as full linguistic validation; the adapter boundary is an architectural property, while each mapping still needs evidence.


## Cross-engine benchmark work — 2026-10-24

| ID | Task | Status | Acceptance evidence / blocker |
|---|---|---|---|
| C2U-BENCH-001 | Identify public Mandarin G2P and Pinyin→IPA candidates | DONE_VERIFIED (discovery only) | Candidate roles, links and source limitations recorded in `docs/audits/current/CROSS-ENGINE-BENCHMARK-2026-10-24.md`. |
| C2U-BENCH-002 | Separate Pinyin, IPA, and three Ukrainian-system evaluation targets | DONE_VERIFIED (protocol) | Distinct metrics and independent gold-data requirements documented; no combined misleading score. |
| C2U-BENCH-003 | Define source-backed benchmark corpus schema | DONE_VERIFIED (schema only) | `docs/audits/current/CROSS-ENGINE-BENCHMARK-CORPUS-SCHEMA-2026-10-24.csv`; example row is explicitly marked NOT_GOLD and must not be scored. |
| C2U-BENCH-004 | Create hosted, isolated execution path | DONE_VERIFIED (CI infrastructure) | Exact-head run [#40078028959](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40078028959) passed all three jobs; Node regression tests, `npm run validate:benchmark-corpus`, latency smoke benchmark, runtime manifest and all three artifacts were confirmed. This verifies orchestration, not linguistic accuracy. |
| C2U-BENCH-005 | Execute g2pC on documented examples | BLOCKED (upstream dependency build) | On run [#40078028959](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40078028959), legacy `pkuseg` native extension compilation failed under Python 3.10 despite `numpy<2`. Workflow emits a `BLOCKED` JSONL artifact; no prediction or score is claimed. Acceptance: a compatible upstream build/runtime or documented source-backed alternative, then successful raw-output capture. |
| C2U-BENCH-006 | Execute g2pW/g2pM on the same held-out corpus | TODO / dependency-gated | Candidate repositories need pinned revisions, verified installation and model-weight setup; then run identical corpus and persist raw outputs/environment manifest. |
| C2U-BENCH-007 | Compare IPA adapters empirically | TODO | Install/pin pinyin-to-ipa, record all candidate outputs, adjudicate target convention, then compute exact match, segmental distance, tone errors and coverage. |
| C2U-BENCH-008 | Independent gold set for the three Ukrainian systems | BLOCKED / evidence-limited | Requires row-level collation against source publications/official tables and data-rights review; current canonical CSV alone is not an independent gold standard. |
| C2U-BENCH-009 | Produce verified comparative leaderboard | TODO | Only after held-out data and all feasible candidates run successfully on the same inputs and the result artifact is checked into the repository. |

**Interpretation guardrail:** no comparative accuracy claim is authorized by source discovery, documented-example smoke tests, or published figures from different test sets. Existing `scripts/benchmark.mjs` remains a latency smoke test, not a cross-engine linguistic benchmark. The hosted workflow reduces the local-runtime blocker but has not yet been validated through a confirmed run of its own workflow; keep public beta / research preview status.


### Exact-head CI verification — 2026-10-24

- Workflow run [#40078028959](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40078028959) completed with conclusion **success** on commit `6c9ba05993be3ff96467fbbfe3a6c21e907f4cb3`.
- All three jobs succeeded: Node baseline, Python candidate metadata probe, and g2pC blocker-recording job. The g2pC job's success means the failure was captured honestly; it does **not** mean g2pC installed or ran.
- Artifacts confirmed: `node-baseline-and-manifest` (714 bytes), `python-candidate-install-contracts` (10,315 bytes), and `g2pc-documented-example-smoke` (350 bytes). The g2pC artifact records the blocked installation rather than fabricated output.
- Node job verified `npm ci`, `npm test`, `npm run validate:benchmark-corpus`, `npm run benchmark`, manifest generation, and artifact upload.
- Corpus validator was hardened to reject malformed CSV quoting, require VERIFIED held-out rows, and guard against training/development leakage annotations. The validator is exposed as `npm run validate:benchmark-corpus`.
- Empirical comparison remains unperformed: no shared held-out gold set, no g2pW/g2pM predictions, no Pinyin→IPA scored comparison, and no independently sourced Ukrainian accuracy corpus. Keep the research preview status.


### Follow-up CI and validator hardening — 2026-10-24

- Follow-up workflow run [#40078336942](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40078336942) completed with **success** on `2b596942e6fce55e1c5928b9a41054616432076f`. All three jobs passed: Node baseline, candidate metadata probe, and g2pC blocker capture. Artifacts were present: `node-baseline-and-manifest` (713 bytes), `python-candidate-install-contracts` (10,320 bytes), and `g2pc-documented-example-smoke` (350 bytes).
- The Node job ran `npm ci`, `npm test`, `npm run validate:benchmark-corpus`, and `npm run benchmark`. This is a verified hosted infrastructure check; it is not an accuracy benchmark.
- A subsequent validator review found two edge cases in the stricter layer checks: an empty IPA convention could pass, and Ukrainian rows were at risk of requiring all three systems instead of at least one. Fixed in commit `57bb9c775344cde0c5bdd1cb8d7ac61617a60376`. The workflow's path filter includes the validator, so a new exact-head CI run should execute; its result must be inspected before marking that fix DONE_VERIFIED.
- PR #43 remains stacked on PR #42 and open. The current PR #43 head is `57bb9c775344cde0c5bdd1cb8d7ac61617a60376`; do not merge it independently of its base or retarget it blindly.
- Research status unchanged: no scored g2pW/g2pM outputs, g2pC remains blocked at upstream dependency installation, no held-out gold corpus, and no comparative linguistic accuracy claim.


### Exact-head validation of the layer-specific guardrail fix — 2026-10-24

- Workflow run [#40079129604](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40079129604) completed with **success** on exact head `57bb9c775344cde0c5bdd1cb8d7ac61617a60376`.
- All three jobs passed: Node regression/corpus/latency baseline; public candidate metadata probe; g2pC blocker capture. Artifacts confirmed: `node-baseline-and-manifest` (713 bytes), `python-candidate-install-contracts` (10,319 bytes), `g2pc-documented-example-smoke` (350 bytes).
- Node job explicitly passed `npm ci`, `npm test`, `npm run validate:benchmark-corpus`, `npm run benchmark`, runtime manifest generation, and artifact upload.
- Validator fix is now **DONE_VERIFIED (structural guardrail only)**: VERIFIED IPA rows must have a non-empty convention other than `not_applicable`; Ukrainian-layer rows may provide one or more system outputs without being forced to populate all three. Existing corpus has no VERIFIED rows, so this verifies the validator's execution path against current data, not every negative/positive edge case in a dedicated unit test.
- g2pC's documented-example step was skipped because installation remains blocked; the job passed by recording the blocker artifact. This is not a model run.
- PR #43 is still open and stacked on PR #42. Latest check reports `mergeable: true`, head `57bb9c775344cde0c5bdd1cb8d7ac61617a60376`; do not merge it separately from its base. No PR was merged.
- Scientific acceptance remains incomplete: no held-out gold corpus, no g2pW/g2pM predictions, no scored IPA-adapter comparison, and no independent three-system Ukrainian gold set. Public beta/research preview remains the appropriate status.


### Validator regression tests — exact-head CI — 2026-10-24

- Added an optional CSV path argument to `scripts/validate-benchmark-corpus.mjs`. Default behavior is unchanged; tests can validate temporary fixtures without mutating the canonical research corpus.
- Added `tests/research-benchmark-validator.test.mjs` with five subprocess-based cases: valid VERIFIED G2P record; reject VERIFIED IPA record without a declared convention; accept a Ukrainian row with one populated system; reject unverified held-out data; reject duplicate case IDs.
- Exact-head workflow run [#40079587766](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40079587766) completed with **success** on commit `d407175f6c46c9c83106f5fa72ae582a86abb337`. All three jobs passed: Node baseline and environment manifest, Python candidate metadata probe, and g2pC blocker capture.
- Artifacts confirmed: `node-baseline-and-manifest` (712 bytes), `python-candidate-install-contracts` (10,318 bytes), and `g2pc-documented-example-smoke` (350 bytes). The g2pC artifact remains a blocker record, not model predictions.
- Node job includes `npm ci`, `npm test` (which auto-discovers `*.test.mjs` under `tests/`), `npm run validate:benchmark-corpus`, `npm run benchmark`, runtime manifest creation, and artifact upload. Exact-head CI success therefore verifies the new tests ran under the repository test runner; no local shell execution is claimed.
- Status: validator edge-case tests are **DONE_VERIFIED** at the hosted workflow level. The test fixtures are structural guardrail checks, not linguistic validation or gold corpus rows.
- PR #42 remains open. PR #43 remains open and stacked on #42; the connector's latest PR metadata currently reports `mergeable: false` for #43, so do not merge it independently or assume conflict-free status. Inspect the exact current diff/base relationship and resolve only through a safe branch update after the base is reconciled.
- Research readiness remains **PARTIAL / research preview**: no independent held-out gold set, no g2pW/g2pM scored runs, g2pC remains blocked by upstream `pkuseg` native build, no empirical Pinyin→IPA comparison, and no independently collated Ukrainian-system gold data. No accuracy ranking is authorized.


### Strict CSV parsing and expanded validator regression suite — 2026-10-24

- Hardened `scripts/validate-benchmark-corpus.mjs` to reject quotes embedded in unquoted fields and non-delimiter characters after a closing quote; CRLF, CR, LF, and quoted multiline fields are handled explicitly.
- Expanded `tests/research-benchmark-validator.test.mjs` from five to eight cases. New cases cover malformed quote syntax, missing one of the required Ukrainian outputs in an end-to-end gold row, and a held-out row whose license still requires permission.
- Hosted CI run [#40084662959](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40084662959) completed with **success** against exact head `d627345671f04a0de4ec7221e2a60995fb0a8f13`. The Node job confirmed the regression test step, corpus validator, existing latency smoke benchmark, runtime manifest, and artifact upload all passed. The other two jobs also completed successfully; the g2pC documented-example step was **skipped** because installation remains blocked, and its artifact records the blocker rather than predictions.
- Structural tests still do not establish linguistic truth. The fixture examples are synthetic test inputs and are not corpus rows or evidence for any transcription system.


## Continuation update — 2026-10-25, cross-engine benchmark guardrails and mobile table access

- PR [#42](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/42) merged at `7067a2ab88b032307db628d4f153f3b2807d6145`: documented a fair layered Mandarin benchmark contract, corpus schema, and the separation of Pinyin, broad IPA, and each Ukrainian-target method. This does not provide empirical accuracy evidence.
- PR [#44](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/44) merged at `d1e94e0e7d6dd6c4be8344e5a7376b16ddba449d`: added the isolated research-benchmark workflow, structural corpus validator, and validator tests; wired the validator regression and structural checks into the existing Quality workflow. Exact-head Quality run [40194934010](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40194934010) passed unit/integration tests, the new validator regression tests, corpus validation, acoustic input guards, production build, deterministic mapping check, conversion smoke benchmark, release checks, and browser regression tests.
- PR [#46](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/46) merged at `58cd2f1dba754172c4e8561d2afe6564516f6440`: made the methodology comparison tables accessible at 320/360/390/430px and added keyboard-scroll Playwright coverage. Exact-head Quality run [40195321277](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/40195321277) passed, including browser regression tests.
- The dedicated `research-benchmark.yml` workflow now includes a `main` push trigger for relevant paths. The available connector only surfaced PR-triggered workflow runs, so the post-merge push-run conclusion and its `node-baseline-and-manifest`, `python-candidate-install-contracts`, and `g2pc-documented-example-smoke` artifacts are **NOT VERIFIED in this pass**. Do not mark that separate runner complete until the run and artifacts are inspected. The g2pC job is designed to emit `BLOCKED` rather than fabricate output if its legacy native dependency fails.
- Research boundary unchanged: benchmark corpus example rows are `NOT_GOLD`; no engine ranking or IPA/Ukrainian accuracy claim is made. Independent, source-backed, rights-reviewed held-out IPA and Ukrainian target gold remain the main scientific blocker.


---

## Current execution snapshot — 2026-11-08

**Snapshot branch:** `main`  
**Snapshot HEAD before this documentation commit:** `91e94b8dd6826927a8e2588a0010bfc1e0bc00ae`  
**Repository state checked:** GitHub repository metadata, recursive main tree, branch list, PR inventory, current README/architecture/data spec/roadmap, package metadata and latest Quality workflow.

### Repository and branch reconciliation

- The repository default branch is `main`; the branch search currently returns only `main`. There are no additional live branches to merge.
- No open pull requests were returned by the repository-scoped PR search.
- PR #50 was merged into main as `91e94b8dd6826927a8e2588a0010bfc1e0bc00ae`; its latest Quality run is [41084676837](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/41084676837).
- PR #48 was explicitly closed without merge because it attempted to put Khmer/Lao/Burmese/Sinhala research into the Chinese repository. Its branch is not present in the current branch list. Do not merge or revive it here; those language projects belong in their respective repositories.
- Historical PRs already merged into main are preserved as commit history. No branch deletion, force-push or blind PR merge was performed.

### Exact-head verification observed

Quality run [41084676837](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/41084676837) completed with conclusion `success` on exact SHA `91e94b8dd6826927a8e2588a0010bfc1e0bc00ae`. The `verify` job passed: dependency installation, unit/integration tests, benchmark corpus validator tests, benchmark corpus validation, Python acoustic-pipeline input guards, production build, generated mapping drift check, conversion benchmark, release constraints, browser installation and browser regression tests.

This is GitHub Actions evidence. A local clone attempt in this environment failed with `Could not resolve host: github.com`; no local npm or pytest execution is claimed. CI's Python step tests only `research/ipa-acoustic/test_measure_formants.py`; it does not mean a Python transcription package exists.

### Corrected current architecture facts

- The browser runtime is JavaScript/Vite and remains static/offline.
- The actual runtime chain is Chinese input → source scanner/script detection → pinned `pinyin-pro` → normalized Pinyin tokens → broad IPA/segmental IPA key → three independent IPA-keyed Ukrainian adapters.
- Root `zh-in-ua.csv` remains the editable canonical source. `src/generated/transcription-map.js` is generated. No Python transcription package, CLI, wheel or PyPI release exists at this snapshot.
- `research/ipa-acoustic/` contains research measurement utilities only; it is not the application engine.
- `package-lock.json` is populated (lockfile v3 with dependency entries); the old note that it is an empty lockfile is superseded. Exact-head CI passed dependency installation. Do not repeat the stale empty-lockfile claim.
- The previous roadmap statement that IPA and Ukrainian outputs are parallel outputs is stale; the IPA-keyed adapter boundary is implemented. The roadmap has been corrected in this update.

### Current task ledger

| ID | Status | Task | Acceptance / evidence |
|---|---|---|---|
| REPO-001 | DONE_VERIFIED | Branch/PR reconciliation | `main` plus retained merged-work branch `feat/python-engine-2026-11-08`; PR #51 merged cleanly; #48 remains closed without merge by scope correction; #50 merged. No open PRs. |
| REPO-002 | DONE_VERIFIED | Exact-head web quality gates | Historical run 41084676837 passed on the earlier baseline. Latest full Quality run 42464642753 passed all five jobs on PR head `2e94cad9279344726d0bf74b35636e303d81d100`, including Node, Python, wheel, clean install, benchmark and browser checks. |
| REPO-003 | DONE_VERIFIED | Canonical documentation structure | Added repository structure guide, Python engine architecture, design spec and implementation plan; README/index/architecture/roadmap linked and reconciled in this commit. |
| REPO-004 | DONE_VERIFIED | Master register/handoff freshness | This register and handoff were reconciled after PR #51 merge `539720a5b9cebcd5f83a011cf107b65f89ae45d2`; latest package Quality evidence is run 42464642753. Subsequent main-branch commits update this register, plan and architecture in place. |
| PY-001 | DONE_VERIFIED | Python engine architecture decision | `docs/PYTHON-ENGINE-ARCHITECTURE.md` and design spec define API, package boundary, dependencies, data and quality gates. |
| PY-002 | DONE_VERIFIED | Implement Python package skeleton and typed API | `python/pyproject.toml`, `python/src/zhua/`, tests; acceptance: clean import/install from built wheel and API contract tests. |
| PY-003 | DONE_VERIFIED | Implement pypinyin pronunciation adapter | Pin pypinyin 0.55.0; test tone-number output, Traditional input, phrase/polyphonic cases and explicit engine differences. Acceptance: reviewed golden fixture; no universal pinyin-pro parity claim. |
| PY-004 | DONE_VERIFIED | Port broad IPA and IPA-keyed Ukrainian adapters | Port current JS IPA behavior and source-row provenance. Acceptance: class-level tests, no collisions, no Pinyin fallback, missing/unsupported cases preserved. |
| PY-005 | DONE_VERIFIED | Package canonical CSV deterministically | Generate package-data copy from root CSV. Acceptance: byte-identical drift check and wheel includes data; no second editable CSV. |
| PY-006 | DONE_VERIFIED | Add CLI and cross-runtime fixtures | `chuktrans` stdin/file/JSON behavior; reviewed parity/difference classifications. Acceptance: CLI clean-env smoke tests and golden fixture. |
| PY-007 | DONE_VERIFIED | Add Python CI and wheel verification | Supported Python matrix, pytest, sdist/wheel build, archive inspection, clean wheel install and CLI smoke test; existing JS gates remain green. |
| PY-008 | BLOCKED | Final PyPI distribution name | CI probe on 2026-11-08 received HTTP 404 / `NO_PUBLIC_PROJECT_JSON` for both `chinese-ukrainian-transcription` and `chuktrans`. This is not proof either name is claimable or reserved. Owner must select a final name and verify claimability immediately before publishing. |
| PY-009 | DEFERRED | OpenCC dependency decision | Core first release does not require OpenCC because pypinyin documents Traditional support. Optional script-normalization extra remains deferred until alignment behavior is tested. Prefer evaluating `opencc-py` over the older alpha `opencc-python-reimplemented`; no dependency added. |
| PY-010 | DONE_VERIFIED | Package/data licensing scope | Owner confirmed original CSV authorship and authorizes inclusion; root MIT applies to code only; full ISC notice for bundled script map included in wheel. Evidence: `docs/LICENSE-AND-DATA-PROVENANCE.md`, `python/THIRD_PARTY_NOTICES.md`, PR #52, wheel archive. |
| PY-011 | DONE_VERIFIED | Automatic script classification | JS and Python share the generated pinned character map; simplified/traditional/mixed/undetermined classification is covered by a seven-case shared fixture; source text is never rewritten. |
| PY-012 | DONE_VERIFIED | Cross-runtime golden expansion | 12 shared cases assert Pinyin, broad IPA and all three Ukrainian systems in both runtimes; six lexical cases carry Han Dian references; `銀行` uses a narrow source-backed pypinyin phrase override. |
| PY-013 | DONE_VERIFIED | Automated accessibility regression | 61 Playwright tests pass, including accessible names, ARIA references, landmarks, live regions, keyboard operations and 200% text resize/no horizontal overflow. |
| PY-014 | BLOCKED | Manual assistive-technology QA | Physical NVDA/JAWS/VoiceOver/TalkBack and device/speech-output checks require human-operated devices; automated browser coverage is not a substitute. |

### Dependency evidence and limits

- pypinyin PyPI page reports version 0.55.0, MIT licensing, and Traditional/phrase/heteronym/tone support. The implementation uses its tone-number API; this adapter does not request connected-speech tone sandhi and treats output as lexical/citation-form.
- OpenCC remains optional and deferred: the alpha accepts Traditional input directly via pypinyin and does not rewrite source text. Revisit only if full script classification/normalization becomes a separately scoped requirement.
- pypinyin and current pinyin-pro are separate G2P engines. Identical Chinese input does not imply identical phrase/heteronym resolution. Any parity fixture must be curated and must label known engine differences rather than forcing false gold values.

### External repository patterns adopted (not copied)

- `unlazy`: acceptance ledger, runnable gates, exact evidence and re-verification.
- `ui-ux-pro-max-skill`: canonical source versus generated/synchronized artifacts and drift checks.
- `obra/superpowers`: design → plan → test-first implementation → verification.
- `mattpocock/skills`: focused workflows with explicit scope and triggers.
- `ponytail`: proportionate tests and explicit disclosure of skipped checks.

### Remaining blockers and next executable work

1. Implement the Python package in `python/` according to the linked plan. This session cannot clone the repository because outbound GitHub DNS resolution fails; therefore local TDD RED/GREEN, wheel inspection and pytest are unavailable here. Do not mark Python implementation complete based on this design documentation.
2. Verify the candidate PyPI distribution name via the live registry before finalizing metadata; no package name is reserved.
3. Build and test the package in a working Python environment, then add Python CI to the existing Quality workflow.
4. Continue source-by-source rights review and manual device/screen-reader QA. The current CI pass does not satisfy those manual gates.

**Release posture:** the web app remains public beta / research preview. The repository is not yet Python-package-ready or fully release-ready. No PyPI publication, release tag or DOI was created.


### Final documentation verification — 2026-11-08

- Verified documentation commit: `2b8ee41a986b393b7e56b8925fb3c77cc9183049`.
- Exact-head Quality workflow [42462895243](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42462895243) completed successfully. The `verify` job passed dependency installation, unit/integration tests, benchmark corpus validator tests, benchmark corpus validation, Python acoustic input guards, production build, generated mapping drift, conversion benchmark, release constraints, browser installation and Playwright browser regressions.
- Exact-head Pages deployment [42462895229](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42462895229) completed successfully.
- Documentation link validation: 31/31 relative links in `docs/INDEX.md` and 17/17 relative links in `README.md` resolve in the commit tree.
- The Quality workflow's Python step still covers only `research/ipa-acoustic/test_measure_formants.py`; it does not test a Python transcription engine, which remains unimplemented.
- No local test command was run: the local clone failed with `Could not resolve host: github.com`. CI is the actual code/test evidence for the verified commit.
- The next implementation blocker is a Python-enabled environment for TDD, wheel build/inspection, clean-install tests and the Python CI matrix. PyPI name verification and source-data licensing review remain separate publication gates.

**Documentation-only follow-up:** the subsequent commit that records this evidence changes only the master register and handoff; it does not change application code, data, scripts, workflows or tests. The exact tested implementation/documentation snapshot remains `2b8ee41a986b393b7e56b8925fb3c77cc9183049`.


## Python engine implementation — 2026-11-08

**Working branch:** `feat/python-engine-2026-11-08`  
**PR:** [#51 — offline Python transcription package and cross-runtime golden tests](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/51)  
**PR head at initial CI dispatch:** `f21b01a98af9a3fd0ba0a2522193b5b7e39a8156`  
**Base:** `main` at `b5f21c206516c162cbd9413039b7c0b448f8b2d1`.

### Implementation state

- `python/pyproject.toml`: PEP 621 package, Python >=3.10, pinned `pypinyin==0.55.0`, `chuktrans` console entry point.
- `python/src/zhua/`: typed result dataclasses, `convert()`, `transcribe()`, `transcribe_all()`, Unicode source scanner, Pinyin normalizer, broad IPA adapter, IPA-keyed CSV map loader, tone rendering and CLI.
- `python/src/zhua/data/zh-in-ua.csv`: packaged copy of canonical root CSV. `scripts/generate-mappings.mjs` now regenerates both JS mappings and this package data.
- `python/tests/fixtures/cross_runtime_golden.json`: six exact-parity Pinyin examples; both Node and pytest suites read the same fixture. This does not imply universal pypinyin/pinyin-pro parity.
- `.github/workflows/quality.yml`: wheel build, isolated venv install, import and CLI smoke test from `/tmp`, Python 3.10–3.13 matrix, Python tests, existing JS and browser gates.
- README, architecture, index, implementation plan and this handoff updated.

### Status ledger

| Area | Status | Evidence / acceptance |
|---|---|---|
| Package/API/CLI implementation | PARTIAL | Source files committed to PR #51; exact-head tests pending |
| IPA-first Ukrainian mapping | PARTIAL | CSV-derived maps use segmental IPA keys; missing cells and unsupported IPA remain unresolved; exact tests pending |
| Shared cross-runtime golden cases | PARTIAL | Both runtimes consume same fixture; exact CI run pending |
| Package-data generation | PARTIAL | Generator and packaged copy committed; CI byte-drift test pending |
| Wheel and clean install | TODO | CI job builds wheel and installs into isolated environment outside checkout; no pass claimed yet |
| Python 3.10–3.13 | TODO | Matrix dispatched; results pending |
| PyPI publication | DEFERRED | Not requested; distribution-name availability and metadata still provisional |
| Data reuse rights | BLOCKED for publication | Source-specific rights have not been fully verified; wheel build is not publication permission |
| Automatic script classification | DONE_VERIFIED | Shared map classifies distinctive Simplified, Traditional, mixed and undetermined cases in JS and Python; source text is never rewritten; shared fixture parity passes |
| Universal engine parity | DEFERRED | 12 curated exact-parity cases pass, including six externally sourced lexical cases and one narrow source-backed Traditional phrase override. Universal equivalence outside the fixture is not claimed. |
| Manual assistive-technology QA | BLOCKED | Automated browser regression is verified (61 tests), but physical screen-reader/device and real speech-output QA require human-operated devices. |

### Verification boundary

The execution environment cannot resolve `github.com` for local clone, so no local pytest, local wheel build, or local clean-install result is claimed. GitHub Actions run [42463805036](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42463805036) was queued/in progress when this entry was written; verify all five jobs on the exact latest PR head before marking any CI acceptance as `DONE_VERIFIED`.

**Release posture:** Python package implementation is in review and not yet verified by completed CI. No PyPI publish, tag or release was created. Web product remains public beta / research preview.


### CI failure analysis and corrective change — 2026-11-08

The first implementation CI run [42463805036](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42463805036) failed after a successful wheel build and install. The failure exposed a real IPA-port defect: the Python port returned the initial-only fragment x for unsupported hm/hng, whereas the JS adapter returns an empty result when the final is unsupported. This also caused false IPA-key collisions during map construction. The port now returns unresolved for any unsupported final, matching src/app/ipa.js; regression assertions cover both interjections.

The same failed run proved that the wheel was buildable and that zhua/data/zh-in-ua.csv was included in the wheel archive, but import smoke testing then stopped at the collision. This is **not** a clean-install pass. The workflow was also strengthened to build both sdist and wheel and inspect the wheel's package-data members before installation.

Latest CI status must be read from the latest PR-head run. Do not use the failed first run as evidence of a passing package.


## Python engine — final verified state, 2026-11-08

**Status: DONE_VERIFIED — merged to main.**

- **Starting main SHA:** `b5f21c206516c162cbd9413039b7c0b448f8b2d1`.
- **Implementation branch:** `feat/python-engine-2026-11-08`.
- **PR:** [#51](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/51), squash-merged after all checks passed.
- **Merge commit:** `539720a5b9cebcd5f83a011cf107b65f89ae45d2`.
- **Exact verified PR head:** `2e94cad9279344726d0bf74b35636e303d81d100`.
- **Quality run:** [42464642753](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42464642753) — all five jobs passed.

### Acceptance evidence

| Gate | Result |
|---|---|
| Python 3.10 | PASS — 10 pytest tests |
| Python 3.11 | PASS — 10 pytest tests |
| Python 3.12 | PASS — 10 pytest tests |
| Python 3.13 | PASS — 10 pytest tests |
| sdist and pure-Python wheel build | PASS |
| Wheel archive includes package code, LICENSE notice and canonical CSV | PASS |
| Isolated virtualenv install from wheel | PASS |
| Import and CLI JSON smoke test from `/tmp`, outside checkout | PASS |
| Canonical CSV generation and byte-drift check | PASS |
| Shared JS/Python golden tests: Pinyin, IPA, all three UA systems | PASS |
| JavaScript unit/integration suite | PASS |
| Benchmark validator, corpus checks, acoustic input guards | PASS |
| Production build, generated mapping drift, conversion benchmark, release constraints | PASS |
| Chromium/WebKit browser regression suite | PASS |

The Python package test suite currently contains 10 tests and passed on every supported Python version. The full workflow also ran `npm ci`, `npm run generate:data`, `python -m build python`, clean-wheel installation and the existing repository checks.

### Built artifacts

- Wheel: `chinese_ukrainian_transcription-0.1.0-py3-none-any.whl` — SHA-256 `d02adbb13d806cb461a330c4e4a5b0edd0dd7e0862b2619c61e3e6960db98c9d`.
- Source distribution: `chinese_ukrainian_transcription-0.1.0.tar.gz` — SHA-256 `03e98a363e1deb1ae5863b02b453b78f52df395f2bd41c906e10134e2a78dc95`.
- CI artifact: `zhua-python-distributions`, artifact ID `13610504221`, uploaded from the successful run.

### Remaining boundaries

- **Do not publish to PyPI yet.** Source-specific rights for the bundled canonical CSV have not been fully verified. The wheel is a build/verification artifact, not permission to redistribute the dataset.
- PyPI distribution-name availability has not been verified; the current project name is provisional.
- `script="auto"` currently reports `undetermined`; the package accepts Simplified and Traditional input but does not claim full script classification/normalization.
- Exact pypinyin/pinyin-pro parity is claimed only for the six reviewed golden examples; polyphonic names and unlisted vocabulary remain engine-dependent.
- Manual screen-reader, keyboard-only, mobile and zoom QA remains a separate repository-wide TODO.

**Release posture:** the Python alpha package is implementation- and CI-verified, but public package publication remains blocked by data-rights review. The wider project remains a research preview/public beta, not fully release-ready.


## Follow-up implementation — script detection, parity and accessibility (2026-11-08)

**Implementation branch:** `feat/script-detection-and-accessibility-2026-11-08`; [PR #52](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/52) merged.

- CSV ownership: the repository owner confirms `zh-in-ua.csv` is their original work and authorizes its inclusion. The earlier source-rights publication blocker is removed for this CSV. Root MIT remains the code license; the owner has not been forced to license the CSV under MIT. See [updated scope note](../../LICENSE-AND-DATA-PROVENANCE.md).
- Third-party script map: generator now emits a package JSON from pinned `@pinyin-pro/data@1.3.1`; the Python wheel packages it and includes the upstream ISC notice in `python/THIRD_PARTY_NOTICES.md`.
- Automatic script detection: Python now shares the browser's character-variant map and reports `simplified`, `traditional`, `mixed`, or `undetermined`. Shared-only text remains undetermined. Source text is never rewritten. Tests share a seven-case detection fixture and verify generated map parity.
- Cross-runtime golden coverage: extended from 6 to 12 cases. Six additional cases (银行, 銀行, 重庆, 音乐, 长大, 中国农业银行) carry independent Han Dian lexical references; the common fixture checks Pinyin and broad IPA in both runtimes and compares all three Ukrainian outputs between runtimes. These are scoped cases, not universal parity or accuracy claims.
- Accessibility automation: added browser regression checks for programmatic names, landmarks, live-region metadata, keyboard operation, and 200% text resize/no horizontal overflow. Existing keyboard/mobile tests remain.
- PyPI name: CI directly queried PyPI. Both candidates returned HTTP 404 / no public project JSON. This does not prove claimability or reservation; keep name selection BLOCKED until owner chooses and performs a final claimability check. No release is published.
- Manual accessibility: PARTIAL. Automated checks are added; actual screen-reader/assistive-technology, physical speech-output and device QA still require a human-operated device session.

Acceptance on exact PR head `5fadfcbf8c07b52375e2575b24b16fd8365f8c11`: generator drift check, Node suite, 12-case cross-runtime suite, 14 Python tests on 3.10–3.13, wheel/sdist build, wheel inspection (including CSV, script map, phrase overrides and full ISC notice), isolated clean install/import/CLI smoke test, and 61 browser tests including the new accessibility spec. Quality run [42466148142](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42466148142) passed all five jobs after retrying a transient Python 3.10 setup failure.


## Final follow-up verification — 2026-11-08 (supersedes earlier snapshot notes)

- **PR #52:** merged by squash. Merge commit: `941d4f2c485e8503df7fcd7b1472bab846f90cd8`.
- **Exact tested PR head:** `5fadfcbf8c07b52375e2575b24b16fd8365f8c11`.
- **Quality run:** [42466148142](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42466148142), final conclusion SUCCESS. All five jobs passed; Python 3.10 initially failed during `actions/setup-python`, then the failed job was rerun and passed.
- **Python:** 14/14 tests on each of Python 3.10, 3.11, 3.12 and 3.13.
- **Browser:** 61/61 Playwright tests passed, including accessible names, landmarks, ARIA references, live regions, keyboard interactions and 200% text resize.
- **Build/install:** deterministic generated maps; wheel and sdist built; wheel archive inspection passed for `zhua` code, canonical CSV, shared script map, pronunciation override JSON, project LICENSE and full upstream ISC notice; clean virtualenv installation, import from `/tmp` and `chuktrans --json` passed.
- **Cross-runtime:** 12 shared Pinyin/IPA cases and all three Ukrainian outputs passed between JS and Python. One narrow source-backed phrase override handles Traditional `銀行`; this does not establish universal engine parity.
- **Script detection:** shared dictionary and seven-case fixture pass for simplified, traditional, mixed and undetermined; source is not normalized.
- **CSV ownership:** owner confirms original authorship and authorizes inclusion. The CSV remains owner-controlled; project MIT applies to code, not automatically to the CSV.
- **Third-party notice:** `@pinyin-pro/data@1.3.1` script map is bundled with its complete ISC notice.
- **PyPI diagnostic:** both `chinese-ukrainian-transcription` and `chuktrans` returned HTTP 404 / no public project JSON at the time of CI. This is not proof of claimability or reservation; final name selection remains BLOCKED pending maintainer decision and final registry check.
- **Manual accessibility:** automated checks pass; physical screen-reader, assistive-technology and device QA remains BLOCKED pending a real device session.

### Final artifacts

- Wheel SHA-256: `5f881ed7c3d2b6175a43cd93f2ad004924938ecb2ba0cae1d4d1f8e93b112dde`.
- sdist SHA-256: `9817bb130cf81b649a8111d711c24abf66d92c36b3793b51a7e689efc305cb78`.
- CI distribution artifact: `zhua-python-distributions`, ID `13611357984`.
- Visual QA screenshots artifact: `redesign-visual-qa`, ID `13611981526`.

**Release posture:** Python alpha is implementation-, build-, clean-install- and CI-verified, but not published. Do not publish until the owner chooses a final PyPI name and performs the final name-claimability check. The wider web product remains public beta / research preview; manual assistive-technology QA and independent linguistic gold-corpus research remain open.

The exact main documentation head `15c1c201e271c696a440091692806d48592a25e3` also passed Quality run `42466483248` and Pages run `42466483269`.


## Continuation — sdist reproducibility and remaining research gates (2026-11-08)

### PR #53: source distribution test reproducibility

- [PR #53](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/53) merged to main as `7baad88eb2d8a17b6563968dcb99ea7ffbef8d46`.
- Exact tested PR head: `1ddcd190ec7598cf22ea0e447b4cb475d7b914fc`.
- Quality run [42482289127](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42482289127) completed SUCCESS; all five jobs passed.
- Four Python versions (3.10–3.13) passed. The workflow builds the sdist, verifies test and fixture inclusion, extracts it into a clean directory, installs its test extra in a fresh virtual environment, and runs pytest from the extracted source tree. The full verify job also passed.
- Change: `python/MANIFEST.in` includes Python tests and JSON fixtures; fixture lookup is now relative to the test package; repository-only canonical CSV byte comparison is conditional on the checkout being present, while packaged-data validation always runs.

### Remaining gates classified

| Gate | Status | Current evidence / acceptance |
|---|---|---|
| Manual screen-reader and physical-device QA | BLOCKED | Protocol added at `docs/ACCESSIBILITY-MANUAL-QA-PROTOCOL.md`. NVDA, VoiceOver, TalkBack, keyboard-only, actual clipboard, mobile speech output and zoom still require human-operated devices. No manual pass is claimed. |
| PyPI distribution name | BLOCKED | Preferred recommendation is `chinese-ukrainian-transcription`; `chuktrans` remains CLI name. Earlier anonymous JSON 404 responses do not prove claimability. Requires maintainer confirmation and authenticated PyPI claimability check. No publication authorized or performed. |
| Independent Pinyin gold corpus | PARTIAL | Ten Han Dian lexical examples are source-backed smoke cases only. A representative locked held-out corpus, reviewer/adjudication metadata and separate development partition remain TODO. |
| Independent broad-IPA gold | TODO / evidence-limited | 403 UW inventory is a notation/source snapshot, not universal phonetic truth. Exact target variety, transcription depth and class-specific evidence must be adjudicated. Audio is not an absolute prerequisite, but evidence must support the exact output convention. |
| Independent Ukrainian gold | TODO / evidence-limited | Canonical CSV supports reproduction/coverage only. Each method requires row-level collation against its primary publication/table, independent review and rights/reuse notes. |
| Cross-engine accuracy ranking | BLOCKED | No accuracy percentage or winner until layer-specific held-out gold partitions and reproducible model environments/raw predictions exist. |

See `docs/audits/current/OPEN-RESEARCH-GATES-2026-11-08.md` for the corpus contract, PyPI recommendation/acceptance steps and detailed gate boundaries.

**Current posture:** source distribution and wheel build/test reproducibility are now CI-verified. Python alpha remains unpublished. The wider product remains a public beta/research preview, not research-complete or release-ready. The only way to close manual QA is a real device session; the owner must confirm the public PyPI name; independent linguistic gold requires source-by-source collation and review.


## Continuation — independent Pinyin lexical smoke expansion (2026-11-08)

- Branch: research/expand-independent-pinyin-gold-2026-11-08, based on main d1dc38628bc1d86c4c420245c52c4105b7874f8c.
- Preserved the existing research/accessibility-gold-corpus-pypi-2026-11-08 branch unchanged; it is 3 commits ahead and 1 behind main and contains overlapping historical documentation, so it was not reused or merged blindly.
- Added four source-linked Han Dian lexical cases (重复, 重量, 方便, 快乐) to the existing independent Pinyin fixture; total 10. Added an explicit fixture-size assertion in the existing test.
- Sources and scoped status are recorded in OPEN-RESEARCH-GATES-2026-11-08.md.
- This is a Pinyin G2P smoke-corpus expansion only. It is not an independently adjudicated held-out corpus, does not establish statistical accuracy, and supplies no independent IPA/Ukrainian gold labels.
- Verification: source entries checked against their Han Dian lexical pages; hosted Quality workflow must pass on the exact PR head before this code change is marked DONE_VERIFIED. Local clone/test execution remains unavailable in this environment because DNS resolution for github.com failed.
- Remaining genuine gates: larger phenomenon-balanced corpus with separate development/held-out/challenge partitions; independent broad-IPA and per-method Ukrainian adjudication; human screen-reader/device QA; maintainer decision and authenticated PyPI claimability check.


## One-pass continuation — Pinyin smoke expansion and benchmark source audit (2026-11-08)

- Starting main SHA: `d1dc38628bc1d86c4c420245c52c4105b7874f8c`.
- PR [#55](https://github.com/ClippyFirst/chinese-for-ukrainians/pull/55) expanded the source-linked Han Dian Pinyin fixture from 6 to 10 and added a fixture-size regression assertion. It was merged after exact Quality run [42488650345](https://github.com/ClippyFirst/chinese-for-ukrainians/actions/runs/42488650345) completed successfully on head `8ddd4e7cf43409e550552281ed7a6922d75b0eaf`. Merge commit: `49a5083076edafd71877824b3694bf0fba34f9e2`.
- Successful exact-run gates: Python 3.10–3.13, Python tests, JS unit/integration, benchmark corpus validator tests, benchmark structure/scoring guards, acoustic input guards, production build, generated mapping determinism, conversion performance benchmark, release constraints, browser regression tests and artifact steps. Workflow run conclusion: success.
- Preserved current architecture and all pre-existing data. The four added cases are Pinyin lexical smoke evidence only; they do not validate IPA/Ukrainian outputs or constitute representative gold.
- New source audit: `MANDARIN-BENCHMARK-SOURCE-AUDIT-2026-11-08.md`. CPP/g2pM and CVTE-Poly are benchmark candidates; AISHELL-3 is a possible Apache-2.0 phrase-level Pinyin source, pending archive-level verification. CVTE-Poly data license was not verified; no external data copied.
- Current open gates: locked balanced G2P gold set; independently supported IPA targets; independent row-by-row collation of each Ukrainian method; same-corpus execution of g2pW/g2pM/g2pC; human screen-reader and physical-device QA; authenticated PyPI claimability/name decision.
- Local clone/test execution remained unavailable in this environment due DNS resolution failure for github.com. Exact hosted Quality run supplies CI evidence for PR #55, not a substitute for independent linguistic review.
- Current main SHA at merge: `49a5083076edafd71877824b3694bf0fba34f9e2`. This follow-up research branch is based on that merge commit; its own final SHA and PR Quality status must be recorded after review.


---

## Cantonese continuation update — 2026-12-17: Ukrainian target system correction

The target is Hong Kong Cantonese + official LSHK Jyutping. The desired output is **one new Ukrainian practical transcription system**, adapted from the owner's supplied Cantonese–Russian practical transcription reference. The inherited Mandarin output methods Кірносова, Кірносова—Цісар and НАНУ are not three Ukrainian Cantonese systems and their data must not be reused as Cantonese evidence.

Canonical new specification: `docs/CANTONESE-UKRAINIAN-PRACTICAL-TRANSCRIPTION.md`. It records the first IPA-backed Ukrainian correspondence proposal, its rationale, explicit uncertainties and acceptance tests. The phonological token contract, README, adaptation audit, engine research note and chat handoff were updated to align with this single-system target.

### Task ledger

| Work item | Status | Evidence / acceptance criterion |
|---|---|---|
| Correct Cantonese target output count and identity | DONE_VERIFIED (documentation) | One new Ukrainian practical system; inherited Mandarin methods explicitly excluded. |
| Initial Ukrainian consonant correspondence proposal | PARTIAL | IPA-based proposal for /ts/, /tsʰ/, [tɕ]/[tʃ], /h/, /x/, /ŋ/, /n/, /p t k/, /d͡z/, /d͡ʒ/ and /g/ documented. |
| Aspiration marker | DONE_VERIFIED as project decision; usability PARTIAL | ASCII apostrophe is fixed; controlled native-reader evaluation must establish whether readers interpret it as intended. |
| Velar nasal /ŋ/ spelling (нґ vs нг or another convention) | BLOCKED on Ukrainian orthographic/usability review | Distinguish /ŋ/ from /n/ and from /n+g/ without unacceptable reading ambiguity. |
| Full vowel/rime adaptation | TODO | Complete LSHK rime inventory, IPA-backed spellings, neutralization policy and regression fixtures. |
| Independent Ukrainian phonological/orthographic review | BLOCKED | Requires qualified reviewer and native-reader evaluation. |
| Contextual Jyutping engine benchmark | TODO | Pinned ToJyutping Python/JS and PyCantonese comparison against source-backed held-out gold. |
| Cantonese runtime and data implementation | TODO | Separate Cantonese data/schema/generator and matching browser/Python adapter; never mix with Mandarin CSV. |

### Evidence and limits

The Russian Wikipedia practical transcription article and the Lingvarium Cantonese transcription page were inspected as comparative/phonological sources. The former documents Russian spellings such as ч for /ts/ and ч' for /tsʰ/; these are not adopted as Ukrainian mappings. The latter describes the /ts/–/tsʰ/ contrast, conditioned palatalized realizations, vowel/coda inventory and syllabic nasals. The Ukrainian mappings remain PROPOSED or REVIEW_REQUIRED; no row is VERIFIED gold.

README now explicitly states that the repository is a research baseline and the inherited runtime is Mandarin-specific. Earlier inherited CI success is not evidence of Cantonese correctness. Do not merge or deploy until a functioning Cantonese implementation passes exact-head validation and linguistic review.


### Verification update for the documentation continuation

- Quality run [50155969361](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50155969361) passed all five jobs on the earlier PR head `492fbe4e394be493e9e6a7eb0e9448f8f5cd703c`. It verifies the inherited Mandarin baseline only.
- The subsequent documentation-only commits have no exact-head workflow run. The available GitHub integration can inspect runs but does not expose workflow dispatch; no local Node/Python/browser runtime was executed. Exact-head CI is therefore BLOCKED/unverified, not passed.
- Latest handoff verification note is in `docs/audits/current/CHAT-HANDOFF.md`. No Cantonese converter, production mapping dataset, or held-out Cantonese benchmark has been implemented in this continuation.


### Executable Cantonese adapter update — 2026-12-17

An experimental Jyutping structural parser and broad IPA adapter have now been implemented in src/cantonese/jyutping-ipa.js, with focused tests in tests/cantonese-ipa.test.mjs and a dedicated npm script/Quality workflow step. A derived 2,336-form LSHK character-table attestation inventory is pinned to upstream commit dad2dd6d6f02fc51138ecc6818f7b38eba5c2ad3 (list.tsv blob 522f41701dd10c4da08d82923ef7ae40d14b9ffb; CC BY 4.0). The broad IPA reference follows PyCantonese 5.0.0 source commit 3d729c01e53f6056cb1c6c527953837e9a106147, which documents Matthews & Yip (2011: 461–463) as its mapping basis.

This is an experimental adapter only. The LSHK inventory is the set attested in a character table, not a complete phonotactic grammar; structural parsing and table attestation are separate. The adapter is not integrated into Han-text G2P, the Mandarin UI, or Python package.

Updated task ledger:
| Work item | Status | Evidence / acceptance criterion |
|---|---|---|
| Pin and attribute LSHK character-table syllable forms | DONE_VERIFIED | 2,336 unique forms; exact source commit/blob and CC BY 4.0 attribution. |
| Experimental Jyutping structural parser | PARTIAL | JS module and tests; independent parser comparison and full legal inventory still needed. |
| Broad Jyutping → IPA adapter | PARTIAL | Contextual nuclei, checked stops, syllabic nasals and tone metadata implemented; exact-head CI pending. |
| Python adapter parity | TODO | Same typed fixtures and exact output parity. |
| Contextual Han → Jyutping engine benchmark | TODO | Pinned ToJyutping Python/JS and PyCantonese comparison against adjudicated held-out cases. |
| Ukrainian vowel/rime mapping | TODO | Complete LSHK rime coverage and justified neutralization rules. |
| Browser/Python Cantonese runtime integration | TODO | Separate Cantonese pipeline, source spans, abstention and parity. |

Exact-head Quality run 50167379892 was queued on earlier adapter head 5b50b149eab6ebbc6ffe772af6a1bc055e5892f6. Subsequent documentation commits may have triggered a later run. Check the latest PR head and actual run conclusion; do not infer success. A local clone/test attempt failed because github.com could not be resolved in the execution environment.


### Complete official LSHK rime-to-IPA matrix

Added a separate matrix for all 60 rimes in the current official LSHK scheme, plus separate entries for syllabic m/ng. The table is mapped to the broad PyCantonese/Matthews–Yip IPA convention and tested across all 60 entries. The current LSHK scheme page says a and oet were added in 2018; a is retained as scheme-listed despite not being attested in the pinned character table. The character table's soei2 (穗) has final oei, which is absent from the current official scheme's rime list; it is explicitly REVIEW_REQUIRED and not normalized.

New artifact: data/cantonese/lshk-rime-ipa-reference.json. New test: tests/cantonese-rime-reference.test.mjs. New CI command: npm run test:cantonese-rimes.

This completes a 60-rime IPA reference matrix, not the Ukrainian orthographic vowel mapping. Ukrainian vowel spellings, length neutralization, and independent native-reader review remain open.


### Python adapter parity milestone

Added a separate experimental Python package cantonese_ukrainian with a Jyutping syllable parser and broad IPA adapter mirroring src/cantonese/jyutping-ipa.js. Canonical LSHK JSON data are synchronized into its package data by scripts/generate-mappings.mjs. Python tests cover representative shared outputs and all 60 official LSHK rimes; wheel assertions and generated-file drift checks now include these data artifacts.

Status: cross-runtime Jyutping syllable→IPA parity is PARTIAL pending CI and broader conformance review. This does not implement Han-text contextual G2P, source-span mapping, or Ukrainian practical transcription. Keep it separate from the inherited Mandarin zhua package.


### Jyutping scheme-vs-attestation handling

Both language runtimes now report official LSHK rime membership separately from exact character-table syllable attestation. Tests include scheme-listed but unattested a1 and zi5, and the character-table outlier soei2/oei, which remains REVIEW_REQUIRED. This avoids conflating a character-table omission with invalid phonotactics or accepting every character-table entry as part of the current official scheme.


### Contextual G2P source pin and licensing boundary

ToJyutping Python 3.2.0 and JS 3.1.1 were pinned to exact package versions; both package repositories bundle the same trie.txt blob and declare BSD-2-Clause. The repository-level code license is confirmed. The xjyutping 1.5.0 source map provides partial lineage evidence: it says the ToJyutping word list selects among Rime readings and adds 512 words. This does not establish the complete source inventory/build lineage for every trie entry; applicable Rime CC BY 4.0 attribution and any other source obligations must be clarified before bundling. PyCantonese 5.0.0 remains a Python comparator with documented HKCanCor/Rime G2P lineage and a Rust extension dependency. The 99% figure in ToJyutping's README is not an independently reproduced benchmark.

Next acceptance: build a held-out, source-linked engine comparison and publish coverage, exact-Jyutping agreement, candidate recall, context/polyphone, tone/coda errors and abstention. Do not select a production engine or report accuracy before this.


### Ukrainian practical rime proposal milestone

A full 60-rime IPA→Ukrainian proposal and onset correspondence table are now present in data/cantonese/ukrainian-rime-proposal.json and data/cantonese/ukrainian-onset-proposal.json. JS and Python adapters consume IPA onset/rime fields only and are tested against every scheme-listed rime. The proposal uses the six-vowel Ukrainian inventory /i ɪ ɛ a ɔ u/ and absence of contrastive vowel length (Pompino-Marschall et al. 2017). It explicitly neutralizes distinctions that Ukrainian orthography cannot encode and marks approximations for /y œ ɵ/, /ŋ/→нг, aspiration digraphs and syllabic nasals as REVIEW_REQUIRED. Tone remains metadata and is omitted from default spelling.

Status: full rime mapping table PARTIAL (complete coverage, but proposed and unreviewed); IPA-first JS/Python adaptation PARTIAL pending exact-head CI and specialist/native-reader evaluation. This is not a validated standard.


### Final verification and stop ledger — 2026-12-17

Corrected code/test head `1f3978ec11dc45dedc5bb3f6e14b0f21dd984aca` passed [Quality run 50169971034](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50169971034), all 5/5 jobs: main verify plus Python 3.10–3.13. Main verify passed Python wheel/sdist build and installation, Python package tests, JavaScript unit/integration tests, dedicated Cantonese IPA/rime/Ukrainian adapter tests, generated-data determinism, benchmark validators, acoustic guards, production build, conversion benchmark, release constraints, and Playwright Chromium/WebKit browser regressions. The previous stale zi5 test assertion was corrected before this passing run.

Final status:
| Work item | Status | Next acceptance |
|---|---|---|
| Pinned LSHK character-table inventory and provenance | DONE_VERIFIED | 2,336 attested forms, exact commit/blob, CC BY 4.0 attribution. |
| Official LSHK 60-rime broad IPA matrix | DONE_VERIFIED | All 60 tested; a/oet and oei discrepancy explicitly handled. |
| JS/Python Jyutping syllable→IPA adapters | DONE_VERIFIED (adapter scope) | Passed all runtimes and tests; contextual Han G2P remains separate. |
| JS/Python IPA-first Ukrainian practical proposal adapters | DONE_VERIFIED (proposal implementation) | All 60 rimes and onset proposal rows tested; linguistic choices remain unvalidated. |
| Ukrainian vowel/consonant practical correspondence table | PARTIAL | Independent Ukrainian phonetic/orthographic and native-reader review, especially aspiration, /y œ ɵ/, /ŋ/, glides and syllabic nasals. |
| Contextual Han-to-Jyutping engine comparison | TODO | Held-out, source-linked benchmark of pinned ToJyutping Python/JS vs PyCantonese; no accuracy score yet. |
| ToJyutping bundled trie data lineage | PARTIAL / BLOCKED | BSD-2-Clause repository notice confirmed; xjyutping provides partial Rime-derived word-list lineage; full trie source inventory/build recipe and any third-party obligations remain unresolved. |
| Full Cantonese browser/Python text converter | TODO | Contextual G2P, word segmentation, source spans, UI integration and parity. |
| Independent specialist review | BLOCKED | Requires Cantonese phonetics and Ukrainian orthography reviewers/native readers. |
| Merge/release/deployment | DEFERRED | PR remains draft; no release/deployment performed. |

The tested code head is `1f3978ec...`; the final audit/handoff commits after it are documentation-only. No code/data/test changes were made after the passing run. A local git clone was blocked by DNS to github.com; CI provides the actual executed verification evidence.

**Release decision:** verified partial Cantonese prototype/research baseline, not release-ready and not yet a full contextual text converter.


### Final evidence update — 2026-12-18

**Exact code/test-head verification:** `b6249e29e52a8b2ff15a3434d998a02b302366fc` passed; subsequent handoff-only commits do not change runtime, data or tests:
- [Cantonese G2P smoke workflow 50178054552](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50178054552): success; six NOT_GOLD fixtures captured across ToJyutping Python, ToJyutping JS and PyCantonese; Python/JS parity passed; gold-template validator and all seven synthetic corpus-validator tests passed; raw artifacts uploaded.
- [Quality workflow 50178054524](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50178054524): success, 5/5 jobs; Python 3.10–3.13 matrix, package build/install, corpus gate, Python/JS tests, Cantonese adapter tests, data generation, production build, release constraints and browser regression tests passed.

**Source and rights decisions refined:**
- ToJyutping repository-level BSD-2-Clause license is confirmed. xjyutping 1.5.0 gives partial evidence that the ToJyutping word list selects among Rime readings and adds 512 words; the full 370 KB trie inventory/build lineage remains unresolved. Do not bundle it before file-level source/attribution clarification.
- PyCantonese documents HKCanCor + Rime-Cantonese as G2P mapping sources. Those sources cannot be treated as independent PyCantonese held-out evidence.
- xjyutping is a useful contextual algorithm comparator (~104k word lexicon) but its derived dictionary is CC BY-SA 4.0 and includes source material with unclear licensing; do not copy it.
- SpiCE CC BY 4.0 is the strongest identified candidate for a small independent, manually re-annotated external subset. Its existing Jyutping dictionary was generated using PyCantonese and its phone tier is force-aligned/coarsely inspected; exclude those annotations from independent gold. Fresh audio-based double annotation and adjudication are required. Label the Metro Vancouver bilingual domain and split by participant/session.
- WenetSpeech-Yue CC BY-NC 4.0 is at most a non-commercial hard-case mining source, not gold by automatic confidence labels. MagicHub Guangzhou Cantonese sources are CC BY-NC-ND 4.0 and are not the Hong Kong core.
- No gold corpus, audio, or third-party dictionary data were downloaded or copied. No accuracy score was computed.

**Current task ledger:**
| Work item | Status | Next acceptance |
|---|---|---|
| Non-gold engine smoke harness and ToJyutping Python/JS parity | DONE_VERIFIED (six fixture scope) | Run 50178054552; raw artifacts retained by Actions. |
| Gold-corpus template, schema, validator and unit tests | DONE_VERIFIED (process gate only) | Seven synthetic unit tests and empty-template validation passed in 50178054552 and Quality 50178054524; no real gold rows. |
| ToJyutping trie provenance | PARTIAL / BLOCKED | Obtain complete source inventory/build recipe and confirm all third-party attribution before bundling. |
| Independent contextual G2P gold | TODO | Rights-check a SpiCE subset, fresh audio-based double annotation, adjudication, participant-level splits and a fixed IPA convention. |
| WenetSpeech-Yue hard-case mining | DEFERRED / LICENSE-RESTRICTED | Only non-commercial use after rights review; no automatic labels as gold. |
| Production engine selection / accuracy benchmark | TODO | Wait for independent gold and leakage audit; publish coverage, exact-match, candidate recall, context, tone/coda, segmentation and abstention metrics. |
| Ukrainian practical mapping specialist/native-reader review | BLOCKED | Independent Cantonese/Ukrainian specialist and native-reader review. |
| Full browser/Python Cantonese converter | TODO | Integrate only after G2P, token contract, segmentation and abstention policy are accepted. |
| Merge/release/deployment | DEFERRED | PR remains draft/open; no merge or release performed. |

A test-first regression check first failed as expected on head `2de1b354...` because an adjudicator could reuse an annotator ID; the validator now rejects that case, and the seven-test smoke suite plus full Quality workflow pass on `b6249e29...`. This is the tested code/test head; later handoff-only commits do not change runtime, data or tests. The PR remains draft/open; no merge, release, or deployment is performed.

### G2P smoke harness implementation and exact-head verification — 2026-12-18

Added `research/cantonese-g2p-smoke/` with pinned, isolated research runners for ToJyutping Python 3.2.0, ToJyutping JavaScript 3.1.1 and PyCantonese 5.0.0. Six source-linked documentation/example inputs are explicitly marked `NOT_GOLD`; runners retain raw output, candidate lists, segmentation, IPA, environment versions and first-call/warm timings. A validator compares ToJyutping Python/JS output fields and refuses accuracy scoring.

- Smoke workflow [50173783194](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50173783194): **success**; all six fixtures captured for all three engines; cross-runtime ToJyutping parity passed; raw JSON artifact uploaded.
- Full Quality workflow [50173783182](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50173783182): **success, 5/5 jobs** on exact code/test head `0035e34847465c1b1870d008718d301d4dfaa079`.

**Observed but not adjudicated:** ToJyutping Python and JS matched on all six smoke cases. PyCantonese and ToJyutping both returned `蛋2` in isolation and `蛋6糕1` in `蛋糕`; however, for `上堂終於講到分數`, PyCantonese's segmentation/phrase map selected `分數 fan6 sou3`, while ToJyutping's default character output selected `分 fan1` + `數 sou3`. For `好學生`, their segmentation boundaries also differed. All engines abstained on the unknown test character `𠮷` and punctuation. These are smoke observations, not gold correctness or accuracy scores. ToJyutping and PyCantonese IPA tone formatting also differs and must not be compared as literal strings without a declared normalization contract.

**Updated task ledger:**
| Work item | Status | Next acceptance |
|---|---|---|
| Non-gold G2P runners and raw-output artifact | DONE_VERIFIED | Smoke run 50173783194; six fixtures captured; artifact retained by Actions. |
| ToJyutping Python/JS parity | DONE_VERIFIED (six fixture scope) | Exact Jyutping/candidate/IPA parity validator passed. |
| Full Quality checks after harness addition | DONE_VERIFIED | Run 50173783182, 5/5 jobs, exact head 0035e348... |
| Contextual reading and segmentation correctness | TODO | Independently adjudicate disagreements and expand held-out gold corpus. |
| ToJyutping trie source lineage/data terms | PARTIAL / BLOCKED | BSD-2-Clause repository notice confirmed; downstream source map gives partial Rime lineage; do not bundle until full trie inventory/build provenance and third-party notices are confirmed. |
| Benchmark accuracy / production engine selection | TODO | Reviewed gold, leakage-resistant split, exact-match and segmentation/candidate/tone/coda/abstention metrics. |
| Ukrainian mapping specialist/native-reader review | BLOCKED | Independent specialist/native-reader access. |
| Full browser/Python Cantonese converter | TODO | Integrate only after engine, token contract, segmentation and abstention policy are accepted. |

No third-party dictionary data were copied into the production package. No accuracy score was calculated. The tested code/test head is `0035e34847465c1b1870d008718d301d4dfaa079`; subsequent commits for this update are documentation-only and require the next exact-head Quality run.


### Source-rights and gold-corpus gate — 2026-12-18

Follow-up inspection refined two earlier conclusions.

1. **ToJyutping license:** upstream repository declares BSD-2-Clause and its LICENSE expressly permits source/binary redistribution subject to notices. The unresolved issue is not absence of a repository license; it is the missing complete source inventory/build provenance for the embedded 370 KB `src/ToJyutping/trie.txt`. Do not bundle the trie until the data lineage/third-party obligations are clarified. Smoke CI installs pinned packages ephemerally and copies no trie data into this repository.
2. **PyCantonese:** its documented G2P model is based on HKCanCor + Rime-Cantonese. HKCanCor is CC BY; Rime main data CC BY 4.0 with a separate ODbL mapping file. The PyCantonese distribution also contains CantoMap GPL-3.0, Common Voice MPL-2.0 and CC0 parallel data, but those are not identified as the two documented G2P mapping sources. Do not use HKCanCor/Rime-derived examples as held-out independent accuracy evidence for PyCantonese.
3. **Smoke interpretation correction:** ToJyutping README explicitly documents that its default `分數` is not a phrase exception and therefore falls back to `fan1 sou3`; it shows a custom phrase override to `fan6 sou3` and explains several contextual meanings/readings. PyCantonese string conversion performs segmentation for ambiguity resolution. The observed output difference is therefore a phrase coverage/context underspecification issue, not a correctness verdict. Fixture stays `NOT_GOLD`.

Added a gold-corpus protocol:
- `research/cantonese-g2p-smoke/gold-corpus.schema.json`
- `gold-corpus-template.json` (empty; no invented gold rows)
- `validate_gold_corpus.py` (source/license/context/split/annotation/adjudication checks and source-level split-leakage guard)
- `test_gold_corpus.py` (synthetic placeholder tests only; no asserted Cantonese readings).

The validator does not judge phonetic truth or legally certify a license. Actual admission requires rights-cleared context, two independent annotations, an adjudicator and explicit IPA convention. No real gold rows or accuracy scores exist yet.

**Verification completed on code/test head `b6249e29e52a8b2ff15a3434d998a02b302366fc`:** smoke workflow [50178054552](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50178054552) passed, including all six NOT_GOLD engine fixtures, parity and seven gold-corpus validator unit tests; full Quality workflow [50178054524](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50178054524) passed 5/5 jobs, including the corpus gate, Python 3.10–3.13, JS tests, build, release checks and browser tests. The next SpiCE corpus work is TODO; no corpus has been downloaded or annotated.


### Additional external baseline — xjyutping 1.5.0

Reviewed the September 2026 xjyutping documentation. It describes context-sensitive segmentation using about 104,000 words, word readings ahead of character defaults, and explicit "guess" status for unresolved polyphones. Its source map says LSHK + Rime-Cantonese (CC BY 4.0) supply character defaults/most words; the ToJyutping word list chooses among Rime readings and adds 512 words; CC-Canto/CC-CEDICT add CC BY-SA 3.0 entries; other book data have no stated license; OpenCC variants are Apache-2.0. Its derived dictionary is CC BY-SA 4.0. Reported evaluation: 95.6% on a held-out half of HKCanCor and 91.7% on selected disagreement cases from fresh SpiCE/MagicHub/WenetSpeech-Yue sentences. These are upstream-reported figures, not reproduced here. HKCanCor is not independent held-out evidence for PyCantonese because it is a documented PyCantonese G2P source. Do not import xjyutping's derived dictionary under this repository's MIT license.

The xjyutping source map provides **partial** external evidence for ToJyutping data lineage (ToJyutping word list selects among Rime readings and adds 512 words), but does not prove every item in ToJyutping's trie has that origin. Keep ToJyutping BSD-2-Clause notices and applicable Rime CC BY 4.0 attribution; obtain upstream file-level data inventory before any trie bundling. See [xjyutping documentation](https://mirror.truenetwork.ru/CTAN/macros/latex/contrib/xjyutping/xjyutping-doc.pdf).


### Independent Cantonese corpus source screen — 2026-12-18

- **SpiCE** (CC BY 4.0) is the best identified candidate for a small re-annotated external subset: 34 Cantonese-English bilingual speakers in Metro Vancouver; audio plus hand-corrected orthographic transcripts and TextGrid. Its existing Jyutping dictionary was generated with PyCantonese + manual entries, and phone tiers are force-aligned/coarsely inspected. Do not use its existing Jyutping/phone annotations as independent PyCantonese gold. A fresh two-annotator/adjudicated subset from audio may be valid with participant-level splits and an explicit Metro Vancouver bilingual-domain label.
- **WenetSpeech-Yue** declares CC BY-NC 4.0; ASR/Jyutping confidence metadata is useful only for non-commercial candidate mining, not gold. Underlying audio rights and derivative/redistribution scope require separate review.
- **MagicHub Cantonese TTS Lite / ASR-CCantCSC** are Guangzhou-variety CC BY-NC-ND 4.0 sources; use only as a separate restricted regional robustness lead, not the Hong Kong core or a redistributable gold source.
- No audio or corpus data were downloaded or copied. This is a source screen, not a completed corpus.

Sources and exact caveats are recorded in `docs/CANTONESE-ENGINE-SOURCE-RESEARCH.md`. Next acceptance: acquire SpiCE under its stated terms, choose a small consent/privacy-safe subset, produce independent annotations and adjudication, and verify participant-level split isolation.

## Cantonese mirror execution register — 2026-12-18

This repository is a Cantonese research branch derived from the Chinese-for-Ukrainians baseline; the historical Mandarin execution rows above do not certify Cantonese functionality. The authoritative Cantonese-specific scope and evidence are in [Cantonese adaptation audit](../../CANTONESE-ADAPTATION-AUDIT.md), [engine/source research](../../CANTONESE-ENGINE-SOURCE-RESEARCH.md), and [gold-corpus gate record](../../CANTONESE-GOLD-CORPUS-GATE-2026-12-18.md).

| ID | Task | Status | Acceptance / evidence |
|---|---|---|---|
| YUE-001 | Preserve current research baseline and verify exact PR head | DONE_VERIFIED | PR #1 remains open Draft; branch head 76e8a66481a37b13e197c650b9839e24b65fa3b0, based on f11498a. Smoke workflow 50245071236 passed. Exact-head Quality run 50245071263 was still in progress at this register update; recheck before completion. |
| YUE-002 | Strengthen gold-corpus process gate against participant/session leakage | PARTIAL pending exact-head CI | Added required anonymized source.leakage_groups, cross-split group isolation, strict unknown-field rejection, documentation and synthetic regressions. Corpus protocol step passed in Quality run 50245071263; final all-job conclusion must still be checked on the eventual documentation HEAD. |
| YUE-003 | Acquire and independently annotate a SpiCE subset | TODO | CC BY 4.0 reuse terms and source citation are documented; still requires selection of a rights/ethics-compliant subset, two qualified independent annotations, third-person adjudication, and participant/session-grouped splits. No corpus rows or audio are admitted yet. |
| YUE-004 | Establish complete ToJyutping trie data lineage | PARTIAL | Pre-trie `preprocess.py` and Rime dictionary commit `5b6d334a878af8cdb180bb48408fae7cf839da1c` are traced; Rime CC BY 4.0 and OpenCC t2s are recorded. Exact trie encoder and historical OpenCC version remain unavailable, so byte-reproducible rebuild is not verified. |
| YUE-005 | Select production contextual G2P | TODO | Independent held-out gold and metrics for segmentation, Jyutping, tone, coda, abstention, IPA agreement and latency are absent. Six smoke fixtures remain NOT_GOLD. |
| YUE-006 | Complete Cantonese text converter/runtime integration | DONE_VERIFIED (experimental scope) | Separate `cantonese.html` and Python `transcribe_cantonese_text()` now run contextual ToJyutping → IPA → Ukrainian proposal with source spans, candidates, tone and abstentions. Word segmentation and full JS/Python parity remain open. |
| YUE-007 | Validate Ukrainian practical adaptation | BLOCKED on specialist/user evidence | Obtain independent Cantonese phonetics and Ukrainian orthography review plus native-reader usability evaluation. Existing tables remain proposals. |

Do not promote YUE-003 through YUE-007 based on green CI. No merge, release, deployment, third-party dictionary copy, or gold pronunciation assertion is authorized by these engineering checks.


### Final exact-head verification — 2026-12-18

The Cantonese validator/code implementation commit is dbd5961f00fca641cf5b5e273d1fc37e35ff64ec. This register was then updated in a documentation-only closeout commit; use the current PR head for the exact final SHA. (base main at afb3501b9a07be1418713617a8c8b1a1512a37ee; 158 commits ahead, 0 behind; PR #1 remains open Draft).

- Quality workflow [50245307132](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50245307132): **success, 5/5 jobs** on the exact branch HEAD.
- Cantonese G2P smoke workflow [50245307056](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50245307056): **success** on the exact branch HEAD.
- The Quality verify job passed Python package tests, the strengthened Cantonese corpus gate, JS unit/integration tests, Cantonese Jyutping/IPA adapters, 60-rime reference checks, Ukrainian IPA-first proposal tests, benchmark/acoustic validators, production build, generated-data determinism, conversion benchmark, release constraints, and browser regressions. Python matrix jobs passed on 3.10, 3.11, 3.12 and 3.13.
- The earlier Quality run 50245071263 on parent code commit 76e8 was cancelled by the newer push; it is not counted as a pass. The exact final-head run 50245307132 is the verification evidence.

YUE-001 and YUE-002 are now DONE_VERIFIED. The remaining corpus, data-lineage, production-engine, Ukrainian expert-review and runtime-integration tasks retain their TODO/BLOCKED statuses. Green CI proves engineering checks, not linguistic accuracy or data rights.


## Execution update — corpus schema contract correction (2026-12-18)

**Task:** Align the gold-corpus JSON Schema with the actual corpus document contract.

**Finding:** `gold-corpus-template.json` and `validate_gold_corpus.py` consume a corpus envelope (`schema_version`, `corpus_id`, optional `purpose`, `records`), but the JSON Schema root previously described a single record. The template therefore could not be validated against the advertised schema.

**Implementation:** The schema now defines the corpus envelope and a `$defs/record` item schema. README, corpus gate, adaptation audit and chat handoff describe the structural-schema / semantic-validator boundary. A regression test checks the envelope and record reference. Cross-record leakage and independent annotator/adjudicator identity remain Python-validator responsibilities.

**Ledger:**
- Gold-corpus schema/document alignment: `PARTIAL` pending exact-head CI.
- Schema contract regression test: `PARTIAL` pending exact-head CI.
- Gold corpus contents: still zero records; no linguistic gold has been fabricated.
- Independent SpiCE annotation, ToJyutping trie lineage, production G2P decision, Ukrainian specialist review and full text-converter integration: unchanged blockers/TODOs.

**Verification:** No local clone is available in this environment. Run and inspect the repository Quality and Cantonese G2P smoke workflows on the exact final PR head before promoting these items to `DONE_VERIFIED`. Previous successful runs predate this correction and are not evidence for it.


## Execution update — reject boolean schema versions (2026-12-18)

**Finding:** Python equality treats `True` as equal to `1`; the executable corpus validator therefore accepted `schema_version: true` even though the corpus contract specifies integer version 1.

**Implementation:** The validator now checks the exact Python type (`int`, excluding `bool`) and value. JSON Schema declares both `type: integer` and `const: 1`. Added a regression test. The synthetic corpus-validator suite now has 12 tests.

**Ledger:** Strict schema-version typing and its regression test are `PARTIAL` pending Quality and G2P smoke CI on the exact final head. No gold records or phonetic labels were introduced.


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



## Documentation closeout commit pointer — 2026-12-18

The coordinated master-matrix, chat-handoff and Cantonese adaptation-audit closeout was committed as `cbfd07e777549ab31067dacd695c1fd62a7a6aec`. That commit records the exact-head Quality #155 and G2P smoke #55 successes on its parent audit head `32d27f309900de8ea242f837d6af479febeb3d2a`. The current branch's subsequent commit is verified by the exact-head CI attached to the current PR head; see the final execution report/Actions checks before marking any later SHA verified.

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


## Cantonese continuation ledger — 2026-12-18

The latest Cantonese-specific continuation is recorded in `docs/CANTONESE-ADAPTATION-AUDIT.md` and `docs/audits/current/CHAT-HANDOFF.md`. It adds explicit engine-primary-versus-gold semantics, regression coverage for the `分數` candidate disagreement, benchmark scorer input guards, and the six-fixture NOT_GOLD JS/Python parity evidence. Latest tested implementation HEAD before this documentation refresh: `04093c3db3b2aca65bc263b87f41d68b812eb787`; Quality #173 and G2P smoke #76 succeeded. The reconciled Cantonese ledger keeps YUE-011 and YUE-014 PARTIAL, YUE-016 and YUE-017 BLOCKED, and YUE-018 DEFERRED. No merge, release or deployment.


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


## Final Cantonese verification pointer — 2026-12-18

Final tested implementation HEAD: `02695075516ba57c08efcc5350a885a642b2c9a7`. Quality CI #178 passed all five jobs and G2P smoke #81 passed on that exact SHA. The final reconciled Cantonese ledger and remaining evidence blockers are in `docs/CANTONESE-ADAPTATION-AUDIT.md` and `docs/audits/current/CHAT-HANDOFF.md`. PR #1 remains Draft/unmerged; readiness remains a partial research prototype, not release-ready.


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



## 2026-12-19 Ukrainian target adapter continuation

Branch: fix/ukrainian-orthographic-adapter-2026-12-19, based on main 57464f5da3ed3abac82d6a6dbb6d52ed1d523509.

The follow-up review found that the adapter concatenated /j/ + vowel as literal йа/йе/йі/йу and that the uy/ɵy/ɔy rime rows omitted their initial vowel. The branch implements a syllable-local orthographic layer using я/є/ї/ю where Ukrainian Orthography (2019), §§ 3–4, represents /j/ + vowel, and corrects the rimes to уй/ий/ой. JavaScript and Python are kept in parity; tests were expanded. The full decision record is docs/CANTONESE-UKRAINIAN-PHILOLOGICAL-REVIEW-2026-12-19.md.

Current software status: DONE_VERIFIED on 716ee172adf2b8cd3a6ef061e6e2d7795f87e1e9. Exact-head Quality CI [50467327844](https://github.com/ClippyFirst/Cantonese-Ukrainian-Phonetic-System/actions/runs/50467327844) passed 5/5 jobs, including Python 3.10–3.13, JS/integration, all Cantonese adapter tests, 60-rime matrix, build/release gates and 31 browser tests. Aspiration, /ŋ/, labialization, full word-context orthography and native-reader acceptance remain open. YUE-014 remains PARTIAL; overall release readiness is unchanged.


CI evidence update — 2026-12-19:
- First PR run 50467118017 failed because Python runtime data lagged canonical JSON (21 passed, 1 failed in Python 3.10); root cause was the package-data copy not being synchronized.
- Commit 66541dc9d746725d075829a11f43591c9b0c6c77 synchronized python/src/cantonese_ukrainian/data/ukrainian-rime-proposal.json with data/cantonese/ukrainian-rime-proposal.json, matching scripts/generate-mappings.mjs.
- The intermediate run 50467161034 began testing that data-sync commit; Python 3.11 and 3.13 completed successfully, Python 3.12 was still running when later branch updates canceled the remaining jobs. It is not an exact-final-head pass.
- The code/data/test branch head 716ee172adf2b8cd3a6ef061e6e2d7795f87e1e9 was verified by exact-head Quality run 50467327844: 5/5 jobs passed. Later documentation-only closeout commits record the result; no linguistic acceptance is inferred.


## Owner decision: aspiration marker — 2026-12-19

The project owner has selected the ASCII apostrophe `'` as the sole practical-orthography marker for Cantonese aspiration. Use `п'`, `т'`, `к'`, `ц'` and `кв'` for the corresponding aspirated onset proposals. The marker is not the Ukrainian letter `х`: do not use `х` in place of the apostrophe in aspirated outputs. Ukrainian `х` remains a genuine segmental mapping for IPA /x/ only. This is a project-level orthographic convention; its reader usability still requires empirical evaluation, but the choice of marker itself is no longer open.


## Ukrainian adapter execution closeout — 2026-12-19

- PR #9 merged to `main` as `c699ee01e03d8546690530e9cb77ba52ee9bccd7`; latest documentation-only main commit: `12f4d1986e2000f42d64c6e2c84ef8d4c7b1ff91`.
- Aspiration mapping is DONE_VERIFIED in canonical and packaged data: /pʰ/ → `п'`, /tʰ/ → `т'`, /kʰ/ → `к'`, /tsʰ/ → `ц'`, /kʷʰ/ → `кв'`. The marker is ASCII apostrophe; /x/ remains `х`. Practical transcription spec and audit wording now match.
- Passing code/test evidence: Quality CI run 50486042542 on implementation head `9e6756bf0e95b4ace9fc01a63dbc7795e2a9bae9`, 5/5 jobs, including Python 3.10, 3.11, 3.12 and 3.13 plus the integrated verify job. Later changes in that PR were documentation-only.
- Hosting: GitHub Pages deploy run 50486537113 succeeded for merge commit `c699ee01e03d8546690530e9cb77ba52ee9bccd7`; URL https://clippyfirst.github.io/Cantonese-Ukrainian-Phonetic-System/ . The subsequent `12f4d19` change is docs-only and does not alter the deployed app.
- Research benchmark runner 50486537115 completed successfully (3/3 jobs). Post-merge Quality run 50486537154 was cancelled and is not claimed as passing; the exact implementation head run above is the verification evidence.
- Remaining acceptance: controlled native-reader evaluation of apostrophe aspiration and unresolved /ŋ/, /kʷ/, /w/, front-rounded vowels, lexical segmentation/prosody, source reproducibility and IPA gold adjudication. Product remains a partial research prototype, not release-ready.