# Third-party notices

## ToJyutping

The Cantonese text resolver uses:
- JavaScript: `to-jyutping@3.1.1`, CanCLID, BSD-2-Clause code; npm tarball integrity is pinned in `package-lock.json`.
- Python: `ToJyutping==3.2.0`, CanCLID, BSD-2-Clause code.

The embedded ToJyutping trie is generated from the Rime Cantonese `jyut6ping3.dict.yaml` source pinned at commit `5b6d334a878af8cdb180bb48408fae7cf839da1c`. Rime's dictionary data is CC BY 4.0. Its license file at that commit is `LICENSE-CC-BY` (blob `f987f3daa1f8637793144323bcd10e330b8db97c`). The historical ToJyutping preprocessor in parent commit `2e6544cbe387c91f6badfc05a095354d06058bfe` confirms this source and performs frequency-based selection plus OpenCC Traditional-to-Simplified conversion.

**Data license is not the same as code license.** Preserve the CC BY 4.0 attribution for the dictionary-derived trie in addition to the BSD-2-Clause ToJyutping code notice. The precise trie encoder and exact OpenCC build version are absent from current upstream history, so byte-for-byte reproducibility is still unverified. The application consumes the upstream package and does not copy the trie into its own source tree.

Attribution: CanCLID, *ToJyutping*, https://github.com/CanCLID/ToJyutping; Rime Cantonese, *jyut6ping3.dict.yaml*, commit `5b6d334a878af8cdb180bb48408fae7cf839da1c`, https://github.com/rime/rime-cantonese; Linguistic Society of Hong Kong, Jyutping scheme.



OpenCC: the historical ToJyutping preprocessing script invokes OpenCC Traditional-to-Simplified conversion. OpenCC is distributed under Apache-2.0; exact historical Python package version was not pinned. Project: https://github.com/BYVoid/OpenCC.

Creative Commons Attribution 4.0 license terms: https://creativecommons.org/licenses/by/4.0/. Rime Cantonese source dictionary is CC BY 4.0; preserve its attribution separately from BSD-2-Clause code.
