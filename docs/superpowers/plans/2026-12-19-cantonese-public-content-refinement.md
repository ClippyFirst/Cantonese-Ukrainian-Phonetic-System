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

- [ ] Run `npm test`.
- [ ] Run the targeted browser tests for the Cantonese root and methodology route.
- [ ] Run build and release checks if environment permits.
- [ ] Inspect the final diff and ensure phonetic engine/data files are unchanged.
