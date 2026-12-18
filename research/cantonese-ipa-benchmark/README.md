# Cantonese → IPA benchmark protocol

**Status: executable scoring protocol; no admitted independent IPA gold records yet.** This directory deliberately contains an empty template. Do not report accuracy until an independently annotated, adjudicated, split-isolated test set has been admitted.

## Evaluate three different tasks separately

1. **Han → Jyutping (contextual G2P):** character/syllable accuracy and Jyutping component error (onset, nucleus, coda, tone). This evaluates the lexical resolver, not the IPA mapping.
2. **Jyutping → IPA (phonological adapter):** segmental phoneme error rate (PER), exact syllable accuracy, tone accuracy and unsupported-form coverage. Input Jyutping must itself be source-backed.
3. **Han → IPA (end-to-end):** segmental PER, tone accuracy, exact syllable accuracy, character/syllable coverage and abstention rate. This combines G2P and IPA adapter and must not be conflated with task 2.

Use one declared IPA convention per benchmark slice. The current runtime convention is broad Matthews & Yip (2011: 461–463), implemented after PyCantonese. Do not score against ToJyutping's different phonetic/narrow IPA output as though the strings were interchangeable. Preserve lexical tone as a separate feature. The scorer groups tie-bar affricates and combining diacritics as single IPA segments and treats vowel length as a diacritic attached to its segment.

## Available benchmark and corpus candidates

| Resource | What it can validate | Evidence and limitations | Admission decision |
|---|---|---|---|
| [yue-g2p-benchmark](https://github.com/hon9kon9ize/yue-g2p-benchmark) | Han-in-context → Jyutping, target-character accuracy and component Hamming/PER | Uses word.hk, 100 Dufu-Analysis examples and 500 colloquial examples from CanCLID/zoengjyutgaai_saamgwokjinji. It scores onset/nucleus/coda/tone, not IPA. Source rights are inherited/mixed and the repository is not a blanket redistribution license. | **Use as a G2P benchmark candidate only after source-level rights and train/test overlap audit.** |
| [xjyutping 1.5.0 evaluation](https://github.com/Beyond3345/xjyutping-tex) | Contextual Han → Jyutping comparison across several corpora | Its documentation reports HKCanCor 95.6% character accuracy on held-out half-files (97.9% excluding sentence-final particles/interjections), 97.5% on CantoMap particles, and 91.7% human judgments on disagreement cases in fresh SpiCE, MagicHub and WenetSpeech-Yue sentences. These are maintainer-reported results, not independently reproduced here; its derived data are CC BY-SA 4.0 and combine sources with incompatible/restricted terms. | **Published comparator, not an independently rerun leaderboard.** |
| [CJKI Yue Phonetic Database](https://www.cjk.org/data/chinese/nlp/yue-phonetic-database/) | 300,000 compounds and ~80,000 readings/variants for ~13,000 Traditional characters, with IPA/SAMPA phonetic transcription available | Curated commercial database, terms supplied under paid licensing; not openly redistributable. The institute states readings are specialist-checked. | **Strongest large-scale licensed IPA lexicon candidate; request a research evaluation license and retain a held-out subset.** |
| [HKCAC](https://www.benjamins.com/catalog/ijcl.6.2.06leu) | Potential direct phonetic/IPA reference | Published descriptions report roughly 170,000 syllables with orthographic and IPA phonetic transcriptions; audio access is reported separately/unavailable in some mirrors. Current download/access and redistribution rights are not established. | **Strongest located historical IPA-label candidate; BLOCKED pending institutional access, rights and format inspection.** |
| [CUCorpora / CUSYL](https://shachi.org/asia/resources/3267) | Syllable-level segmental/tone and acoustic checks | CUSYL describes 1,800 Cantonese syllables with pitch marking, four speakers (7,200 repetitions), manual transcription and common colloquial/lazy variants. Metadata list paid licensing; exact IPA label format and license terms require direct inspection. | **High-value acoustic/phonetic candidate; BLOCKED pending license and transcription manual.** |
| [PyCantonese `g2p()`](https://docs.pycantonese.org/stable/g2p.html) | Independent implementation baseline for Han → IPA, with word segmentation and Jyutping→IPA | It composes PyCantonese character-to-Jyutping and IPA conversion. Its output is useful for differential testing, but it is not gold: it has its own lexicon/segmentation errors and shares the broad IPA convention lineage with this project. | **Run as a baseline system; never treat agreement as ground truth.** |
| [SpiCE](https://doi.org/10.5683/SP2/MJOXP3) | Acoustic alignment diagnostics and a manually adjudicated subset after reannotation | CC BY 4.0; recordings and four-tier TextGrids are available. However, Cantonese phone tiers were force-aligned using a dictionary generated from PyCantonese Jyutping and were only coarsely inspected, with no manual phone-tier correction. Thus phone tier is NOT independent IPA gold. | **Use audio/orthography for a new independent annotation subset; do not score its existing phone tier as gold.** |
| [CantoMap](https://github.com/gwinterstein/CantoMap) | Spoken Han/Jyutping contextual G2P and lexical segmentation | 12h48m audio, manually segmented text and Jyutping; GPL-3.0. It is not a direct IPA gold set. | **Useful separate G2P evaluation split; license constrains redistribution.** |
| [HKCanCor](https://github.com/fcbond/hkcancor) | Han → Jyutping lexical evaluation | CC BY; transcripts include Jyutping, but no audio in the public transcription repository. It is also a source used by PyCantonese's mapping path, so it is not an independent held-out set for that engine. | **Training/reference source for some systems, not independent PyCantonese test data.** |
| [WenetSpeech-Yue](https://huggingface.co/datasets/ASLP-lab/WenetSpeech-Yue) | Large-scale speech/ASR robustness and Jyutping-confidence filtering | 21,800 hours, metadata includes Jyutping confidence and character timestamps; CC BY-NC 4.0. Not IPA gold, and NC restricts commercial use. | **Research-only acoustic/ASR robustness candidate, not product gold.** |

## Baseline comparison protocol

Run the local engine and PyCantonese 5.x `g2p()` on identical source strings. Align word/syllable outputs, report Jyutping disagreements separately from IPA-adapter disagreements, and preserve abstentions. A shared output is a consensus signal only, not an adjudicated reference. Evaluate final claims against HKCAC/CUSYL/CJKI-derived rights-cleared gold, not against PyCantonese alone.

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
