# Legacy Mandarin Python engine — historical architecture

> **Scope notice:** this document describes the inherited Mandarin/Pinyin `zhua` package only. It is not the architecture of the Cantonese product and none of its Pinyin assumptions, mappings or three Ukrainian output systems may be used for Cantonese.

The primary Python engine is now `cantonese_ukrainian.transcribe_cantonese_text()`, and the primary command is `cantonese-ukrainian`. The Cantonese pipeline is:

```text
Hong Kong Cantonese text
→ ToJyutping primary/candidate readings
→ source-span alignment
→ project Jyutping parser
→ typed broad IPA + lexical tone
→ IPA-keyed Ukrainian practical proposal
```

The rest of this file is retained as a historical record of the legacy `zhua`/Pinyin implementation. It documents Mandarin-only package behavior and must not be treated as a Cantonese requirement or acceptance criterion. See [current architecture](./ARCHITECTURE.md), [Cantonese phonological token contract](./CANTONESE-PHONOLOGICAL-TOKEN-CONTRACT.md) and [Cantonese source research](./CANTONESE-ENGINE-SOURCE-RESEARCH.md).
