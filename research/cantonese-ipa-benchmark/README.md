# Cantonese → IPA benchmark protocol

**Status: executable scoring protocol; no admitted independent IPA gold records yet.** This directory deliberately contains an empty template. Do not report accuracy until an independently annotated, adjudicated, split-isolated test set has been admitted.

## Evaluate three different tasks separately

1. **Han → Jyutping (contextual G2P):** character/syllable accuracy and Jyutping component error (onset, nucleus, coda, tone). This evaluates the lexical resolver, not the IPA mapping.
2. **Jyutping → IPA (phonological adapter):** segmental phoneme error rate (PER), exact syllable accuracy, tone accuracy and unsupported-form coverage. Input Jyutping must itself be source-backed.
3. **Han → IPA (end-to-end):** segmental PER, tone accuracy, exact syllable accuracy, character/syllable coverage and abstention rate. This combines G2P and IPA adapter and must not be conflated with task 2.

Use one declared IPA convention per benchmark slice. The repository's current runtime uses ToJyutping only to obtain candidate Jyutping readings (JavaScript 3.1.1; Python 3.2.0), then applies its own Jyutping parser and IPA adapter under the broad Matthews & Yip (2011: 461–463) convention. PyCantonese 5.x is a separate differential baseline, not a runtime dependency or gold source. Do not score against ToJyutping's own IPA output or PyCantonese output as though either were adjudicated reference labels. Preserve lexical tone as a separate feature. The scorer groups tie-bar affricates and combining diacritics as single IPA segments and treats vowel length as a diacritic attached to its segment.

## Available benchmark and corpus candidates

| Resource | What it can validate | Evidence and limitations | Admission decision |
|---|---|---|---|
| [yue-g2p-benchmark](https://github.com/hon9kon9ize/yue-g2p-benchmark) | Han-in-context → Jyutping, target-character accuracy and component Hamming/PER | Uses word.hk, 100 Dufu-Analysis examples and 500 colloquial examples from CanCLID/zoengjyutgaai_saamgwokjinji. It scores onset/nucleus/coda/tone, not IPA. Source rights are inherited/mixed and the repository is not a blanket redistribution license. | **Use as a G2P benchmark candidate only after source-level rights and train/test overlap audit.** |
| [xjyutping 1.5.2 evaluation](https://github.com/Beyond3345/xjyutping-tex) | Contextual Han → Jyutping comparison across several corpora | Version 1.5.2 (2026-10-13) reports HKCanCor 95.6% character accuracy on held-out half-files (97.9% excluding sentence-final particles/interjections), versus 92.6%/96.1% for ToJyutping 3.2.0; 97.5% on CantoMap particles versus 83.0% for ToJyutping; and 95.3% human judgments on disagreement cases in fresh SpiCE, MagicHub and WenetSpeech-Yue sentences versus 60.7% for ToJyutping. These are maintainer-reported results, not independently reproduced here. The 92.6%/96.1% baseline is specifically Python ToJyutping 3.2.0 and does not directly validate the browser's separately pinned JS 3.1.1. Derived data are CC BY-SA 4.0, with source-specific caveats including rare-character readings without explicit license and WenetSpeech-Yue word counts under CC BY-NC 4.0. | **Published Jyutping comparator, not IPA gold and not an independently rerun leaderboard.** |
| [CJKI Yue Phonetic Database](https://www.cjk.org/data/chinese/nlp/yue-phonetic-database/) | 300,000 compounds and ~80,000 readings/variants for ~13,000 Traditional characters, with IPA/SAMPA phonetic transcription available | Curated commercial database; standard Jyutping is supplied and IPA-accurate transcriptions can be provided. Paid licensing, not openly redistributable. Exact IPA conventions and evaluation license must be confirmed. | **Strongest large-scale licensed IPA lexicon candidate; request a research evaluation license and retain a held-out subset.** |
| [HKCAC](https://etd.ohiolink.edu/acprod/odb_etd/ws/send_file/send?accession=osu1143227948&disposition=attachment#page=112) | Potential direct phonetic/IPA reference | Eight hours of spontaneous radio speech, about 170,000 characters and 56 Excel files with orthographic and IPA phonetic transcription. Historical sources say the transcription download was once available but audio was not; a later Cantonese ASR survey reports the corpus is inaccessible. Copyright is held by the corpus authors and commercial reproduction/use is forbidden; seek explicit permission. | **Strongest located historical IPA-label candidate; BLOCKED pending institutional access, rights and format inspection.** |
| [CUCorpora / CUSYL](https://shachi.org/asia/resources/3267) | Syllable-level segmental/tone and acoustic checks | CUSYL contains about 1,800 isolated syllables from four speakers (7,200 tokens, ~55 minutes), pitch marking and common colloquial/lazy variants. It is not established that its labels are IPA. SHACHI lists a non-commercial research institute price of US$1,250, with company/commercial tiers higher; exact terms and transcription manual must be inspected. | **High-value acoustic/phonetic candidate; BLOCKED pending license and transcription manual.** |
| [PyCantonese `g2p()`](https://docs.pycantonese.org/stable/g2p.html) | Independent implementation baseline for Han → IPA, with word segmentation and Jyutping→IPA | It composes PyCantonese character-to-Jyutping and IPA conversion. Its output is useful for differential testing, but it is not gold: it has its own lexicon/segmentation errors and shares the broad IPA convention lineage with this project. | **Run as a baseline system; never treat agreement as ground truth.** |
| [SpiCE](https://doi.org/10.5683/SP2/MJOXP3) | Acoustic alignment diagnostics and a manually adjudicated subset after reannotation | CC BY 4.0; recordings and four-tier TextGrids are available. However, Cantonese phone tiers were force-aligned using a dictionary generated from PyCantonese Jyutping and were only coarsely inspected, with no manual phone-tier correction. Thus phone tier is NOT independent IPA gold. | **Use audio/orthography for a new independent annotation subset; do not score its existing phone tier as gold.** |
| [CantoMap](https://github.com/gwinterstein/CantoMap) | Spoken Han/Jyutping contextual G2P and lexical segmentation | 12h48m audio, manually segmented text and Jyutping; GPL-3.0. It is not a direct IPA gold set. | **Useful separate G2P evaluation split; license constrains redistribution.** |
| [HKCanCor](https://github.com/fcbond/hkcancor) | Han → Jyutping lexical evaluation | CC BY; transcripts include Jyutping, but no audio in the public transcription repository. It is also a source used by PyCantonese's mapping path, so it is not an independent held-out set for that engine. | **Training/reference source for some systems, not independent PyCantonese test data.** |
| [WenetSpeech-Yue](https://huggingface.co/datasets/ASLP-lab/WenetSpeech-Yue) | Large-scale speech/ASR robustness and Jyutping-confidence filtering | 21,800 hours, metadata includes Jyutping confidence and character timestamps; CC BY-NC 4.0. Not IPA gold, and NC restricts commercial use. | **Research-only acoustic/ASR robustness candidate, not product gold.** |

## Baseline comparison protocol

Run the repository's ToJyutping-backed text path and PyCantonese 5.x `characters_to_jyutping()` / `g2p()` on identical source strings. PyCantonese's raw-string API performs word segmentation and returns word spans when its segmenter is called with offsets; its mapping is based on HKCanCor and Rime-Cantonese, so those sources are not independent held-out gold for that baseline. Align word/syllable outputs, report Jyutping disagreements separately from IPA-adapter disagreements, and preserve abstentions. A shared output is a consensus signal only, not an adjudicated reference. Evaluate final claims against HKCAC/CUSYL/CJKI-derived rights-cleared gold, not against PyCantonese alone.

The current ToJyutping browser/Python adapters return character-level reading rows and candidate alternatives; they do not expose lexical word boundaries. PyCantonese's segmenter is a viable research comparator, but its model is trained using HKCanCor, Rime-Cantonese, Common Voice Cantonese and the Cantonese-Traditional Chinese Parallel Corpus, whose source terms are not a single permissive license. Do not port its model or bundle its training data until file-level data rights and a dual-runtime-compatible implementation are resolved. Until then, the product must label its output as syllable-spaced and must not imply validated lexical segmentation or sentence-level prosody.

The separate [yue-g2p-benchmark](https://github.com/hon9kon9ize/yue-g2p-benchmark) repository supplies contextual Jyutping samples from word.hk, Dufu-Analysis and colloquial examples; it reports character accuracy and onset/nucleus/coda/tone component error rather than IPA PER. Its README warns about a model artifact with a reported backdoor; do not execute the model. Audit all inherited source rights before reuse.

## Why SpiCE's existing phone tier is not gold

The published transcription protocol states that Cantonese pronunciations were generated by mapping segmented characters to Jyutping with PyCantonese and supplementing manual entries, then force-aligned with Montreal Forced Aligner. The authors state that phone tiers were only coarsely inspected and not manually corrected. This makes it useful for alignment diagnostics, but not an independent reference for evaluating PyCantonese-derived G2P or a Jyutping-to-IPA adapter.

## Required gold record

Each admitted item must contain exact Cantonese context and interpretation, source and rights evidence, IPA convention, two independent IPA annotations by distinct qualified annotators, adjudicator/rationale, lexical tone separated from segmental IPA, and leakage groups for speaker/session/transcript lineage. Keep audio outside the public repository unless rights explicitly allow redistribution. Split by speaker/session/source lineage before selecting a held-out test set.

## Run the protocol

```sh
python research/cantonese-ipa-benchmark/validate.py research/cantonese-ipa-benchmark/gold-template.json
python research/cantonese-ipa-benchmark/score.py research/cantonese-ipa-benchmark/gold-template.json predictions.json --split test
python -m unittest discover -s research/cantonese-ipa-benchmark -p 'test_*.py' -v
```

An empty template validates as an empty template; scoring refuses to emit accuracy without admitted test records.


Additional candidate: [Naozumi0512/g2p-Cantonese-aggregate](https://huggingface.co/datasets/Naozumi0512/g2p-Cantonese-aggregate) describes 68,500 words/phrases and selected polyphonic-character labels in Jyutping. It aggregates Rime Cantonese, Words.hk and CantoDict with inherited/mixed terms; use only after per-source license and leakage audit. It is a contextual G2P/Jyutping candidate, not an IPA gold set.


## Latest runtime and scorer clarification — 2026-12-18

The product runtime is ToJyutping primary/candidate Jyutping → repository-owned Jyutping parser/IPA adapter → Ukrainian proposal. PyCantonese is a differential research baseline, not the production runtime or gold. Six NOT_GOLD fixtures show limited JS/Python ToJyutping parity; the phrase `分數` exposes a primary/candidate disagreement and a different PyCantonese segmented output. The scorer now rejects malformed prediction objects and IPA/tone types explicitly. No real gold records exist, so the benchmark still produces no accuracy score.


## Differential smoke evidence — NOT_GOLD only

The six-fixture artifact has 25 character-aligned rows: ToJyutping JS 3.1.1 and Python 3.2.0 agree 25/25; PyCantonese 5.0.0 agrees with ToJyutping on 24/25 after flattening segmented readings. The one difference is `分` in `分數` (`fan1` vs `fan6`). This is a curated differential smoke observation, not an accuracy score, representative benchmark, or gold reference. The gold template remains empty and the scorer must continue refusing accuracy claims without adjudicated records.
