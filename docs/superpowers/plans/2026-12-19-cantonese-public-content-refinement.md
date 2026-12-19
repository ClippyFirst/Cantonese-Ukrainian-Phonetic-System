# Cantonese public content refinement — implementation plan

> **For agentic workers:** Use the repository's normal implementation and verification workflow; this plan is executed in the current branch.

**Goal:** Make the public Cantonese converter, methodology page and README clearer, more idiomatic in Ukrainian and more explicit about the experimental status of each output.

**Architecture:** Keep the existing static HTML and documentation structure. Add a reusable project content skill and regression tests for terminology and evidence-safe claims. Do not alter the phonetic engine, data, IPA mappings or UI behavior.

**Tech Stack:** HTML, Markdown, Node.js built-in test runner.

**Spec:** User-approved continuation of the anti-AI-slop redesign; preserve the Jyutping → IPA → Ukrainian pipeline and research-prototype status.

## Global constraints

- The product targets Hong Kong Cantonese.
- The Ukrainian practical transcription remains experimental and unvalidated.
- No linguistic claim, example, IPA form, benchmark or approval may be invented.
- Keep technical detail available through research links without burdening first-time users.
- No new runtime dependency or phonetic-engine changes.

## Review focus

- A first-time reader cannot distinguish Jyutping, IPA and Ukrainian output.
- Copy implies certainty or an approved transcription standard.
- Internal benchmark jargon appears in public content.
- Public labels drift across homepage, methodology and README.
- A simplified caveat accidentally removes an important limitation.

---

### Task 1: Lock terminology and page-copy expectations

**Files:** Create `tests/cantonese-content.test.mjs`.

- [x] Define expected plain-language terminology and disallowed stale phrases before editing public content.

### Task 2: Refine public copy

**Files:** Modify `index.html`, `cantonese-methodology.html`, `README.md`.

- [x] Explain input and outputs directly.
- [x] Explain the pipeline in reader-facing language.
- [x] Preserve uncertainty, segmentation and tone-sandhi limitations.
- [x] Replace internal jargon with clear Ukrainian equivalents.

### Task 3: Add reusable content skill and register

**Files:** Create `.agents/skills/cantonese-content/SKILL.md`; modify `docs/THIRD_PARTY_SKILLS.md`.

- [x] Define editorial, terminology and evidence gates for future content work.

### Task 4: Record audit and handoff

**Files:** Modify current UI/content audit and post-merge handoff.

- [x] Record scope, changes, verification and limitations.

## Verification

- [x] Run repository JavaScript tests (70/70 passed).
- [x] Run browser regression tests (35/35 passed), including converter aliases and methodology screenshots.
- [x] Quality CI build, release checks and Python 3.10–3.13 matrix passed.
- [x] Inspect the final scope: no phonetic engine, IPA mapping, Ukrainian adapter logic or dataset files changed.


## Verified outcome

- Exact tested PR head: `b10b8fdf4788ea26671232e8e23887f891ff9926`.
- Quality CI run: `50510004705` — success, 5/5 jobs.
- JavaScript tests: 70 passed, 0 failed.
- Browser regression: 35 passed.
- Additional targeted suites: 7 passed and 8 passed.
- Python package matrix: Python 3.10, 3.11, 3.12 and 3.13 all passed.
- Visual QA artifact: `17318273264`, manually reviewed at 320/360/390/430/1280 px.
- Scope remained public copy, content skill, docs and tests; no phonetic-engine or dataset changes.
