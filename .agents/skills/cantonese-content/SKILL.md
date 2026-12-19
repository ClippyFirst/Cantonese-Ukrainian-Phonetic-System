---
name: cantonese-content
description: Use when writing, editing, auditing or translating public-facing Ukrainian content for the Cantonese converter, its methodology, README, labels or research explanations.
---

# Cantonese content and editorial review

Write for a Ukrainian-speaking reader who wants to understand or use a Cantonese pronunciation tool. The interface is a working research tool, not a marketing landing page.

## Required workflow

1. Identify the reader's immediate question on the page: what can I enter, what will I get, how should I interpret it, and what should I not assume?
2. Separate user-facing explanation from implementation detail. Put concise meaning in the page; link to specifications for exhaustive phonological rules, provenance and status ledgers.
3. Preserve the actual pipeline and epistemic status: Cantonese text → LSHK Jyutping → broad IPA → experimental Ukrainian practical transcription. Never imply that a proposed mapping is an approved standard or that an unverified reading is certain.
4. Verify every factual claim against repository primary sources, source registries and tests. Distinguish established facts, implementation behavior, project decisions and unresolved hypotheses. Never invent linguistic examples, IPA, accuracy figures, expert approval or corpus status.
5. Use idiomatic, precise Ukrainian. Expand specialist terms on first use when the reader needs them. Prefer “еталонний корпус із незалежно перевіреними транскрипціями” to unexplained “gold”; prefer “українська практична транскрипція” to internal shorthand such as “пропозиція”.
6. Make each sentence carry one useful fact or instruction. Replace promotional framing, empty reassurance, generic claims (“прозорі кроки”, “новий рівень”), filler introductions and AI-sounding symmetry with concrete descriptions.
7. Lead with the positive task or explanation. Use negative comparisons only when they prevent a real misunderstanding (for example, Cantonese is not Mandarin and Jyutping is not Hanyu Pinyin).
8. Keep labels short and consistent across the converter and methodology page. Use the same term for the same pipeline stage.
9. Preserve caveats that materially affect interpretation. Simplify their language, not their substance. Do not hide limitations merely to make copy sound confident.
10. After editing, check links, page metadata, heading order, keyboard-visible labels, responsive layout and tests that assert product terminology.
11. Audit every shipped or directly linked public surface, not just the main route: compatibility aliases, methodology pages, user guides, README entry points, legacy pages and navigation labels.
12. Mark archived or out-of-scope tools visibly and in page metadata. Never let a legacy page look like the current product; explain its status without implying that its old results have been revalidated.
13. Keep technical/developer documentation in its established language when translation would add churn without helping the intended reader. Make the index and the first useful explanation navigable in Ukrainian.

## Preferred terminology

| Use | Avoid in public copy |
|---|---|
| гонконгська кантонська | generic “китайська” when the variety matters |
| романізація Jyutping / запис Jyutping за схемою LSHK | “фонетичний алфавіт Jyutping” або твердження, що це IPA |
| широка IPA-транскрипція | “точна вимова” |
| українська практична транскрипція | “українська пропозиція” |
| основне читання рушія та альтернативні кандидати | “правильне читання” без незалежної перевірки |
| еталонний корпус із незалежно перевіреними транскрипціями | unexplained “IPA gold” |
| тонове сандхі (зміна тону в мовленні) | unexplained “tone sandhi” |

## Project-specific editorial constraints

- The owner-selected ASCII apostrophe (`'`) is the project's aspiration marker in Ukrainian output (`п'`, `т'`, `к'`, `ц'`, `кв'`). Do not replace it with `х`; `х` is reserved for the separate IPA /x/ mapping. Describe the apostrophe as a project convention, not a Ukrainian orthographic norm.
- Do not call Jyutping a phonetic alphabet or equate it with IPA. Explain it as a Cantonese romanization scheme.
- Use `PROPOSED` and `REVIEW_REQUIRED` as implementation statuses only when explaining what they mean to readers; do not present them as independent linguistic verdicts.
- Distinguish engine-selected readings from adjudicated readings. Candidate lists are not confidence intervals or proof of correctness.
- Keep the reader-facing contract explicit: the tool transcribes pronunciation, not meaning; Jyutping is romanization, IPA is a separate transcription layer, and Ukrainian output is experimental.
- In Ukrainian-facing docs, translate table headings and technical labels where this does not break literal code/API identifiers.
- Keep English developer documentation where it is the repository's established language, but make its opening status and user-facing summary understandable to Ukrainian project users.

## Review checklist

- Can a first-time reader say what to enter and what each of the three outputs represents?
- Does the page state plainly that the tool transcribes pronunciation rather than translating meaning?
- Does it distinguish Jyutping romanization from IPA and identify the project's selected IPA convention without calling it an official LSHK IPA standard?
- Can a first-time visitor reach a concise, first-party user guide directly from the converter?
- Is the target variety named as Hong Kong Cantonese?
- Is Jyutping distinguished from IPA and from Ukrainian practical transcription?
- Are uncertainty and prototype status stated plainly, without exaggeration?
- Does each warning explain a real limitation and its practical consequence?
- Is any sentence decorative, repetitive, vague or more confident than the evidence?
- Do visible labels match the terminology in the methodology and README?

## Example

Instead of: “Від кантонського тексту — до Jyutping, IPA та української практичної пропозиції. Три прозорі кроки, щоб бачити не лише результат, а й те, як його отримано.”

Write: “Встав текст гонконгською кантонською. Конвертер покаже запис Jyutping, широку IPA-транскрипцію та експериментальний запис українськими літерами.”

The replacement names the input, the outputs and the status of the Ukrainian result without a promotional promise.
