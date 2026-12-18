# Third-party notices

## ToJyutping

The Cantonese text resolver uses:
- JavaScript: `to-jyutping@3.1.1`, CanCLID, BSD-2-Clause code; npm tarball integrity is pinned in `package-lock.json`.
- Python: `ToJyutping==3.2.0`, CanCLID, BSD-2-Clause code.

Upstream history contains a pre-trie preprocessing script at parent commit 2e6544cbe387c91f6badfc05a095354d06058bfe (script blob 0d5a7e417b783c1f1b1120d9a078ad8cb0105cee). It downloads the Rime Cantonese jyut6ping3.dict.yaml source pinned at commit 5b6d334a878af8cdb180bb48408fae7cf839da1c, whose LICENSE-CC-BY blob is f987f3daa1f8637793144323bcd10e330b8db97c (CC BY 4.0), then applies frequency-based reading selection and OpenCC Traditional-to-Simplified conversion.

That establishes a Rime-derived pre-trie source path, not the complete provenance of the currently shipped trie. After the trie replacement commit ed3630e9c1f62bd19f6bb38bdb52e9d92d3fadc1, upstream changed trie.txt again in dictionary-update commits 448624d6092d4573e0b8d252152d550727e56441 (2024-08-16) and 9b1a4a1977286228f5ebdae595fed656b0b7ee20 (2024-09-24; current trie blob 2f72975ced950786bf97e5edaea5f6f49379fefb). Those later updates do not include source dictionary snapshots or the generator. The precise encoder and historical OpenCC package version are also absent.

**Data license is not the same as code license.** The ToJyutping code is BSD-2-Clause. The historical pre-trie source is CC BY 4.0, so retain its attribution as a precaution for known Rime-derived material; however, do not claim that the current complete trie has a fully established file-level license or source inventory. Its current data provenance remains unresolved. The application consumes upstream packages and does not copy the trie into its own source tree.

Attribution for the known historical source path: CanCLID, *ToJyutping*, https://github.com/CanCLID/ToJyutping; Rime Cantonese, *jyut6ping3.dict.yaml*, commit `5b6d334a878af8cdb180bb48408fae7cf839da1c`, https://github.com/rime/rime-cantonese; Linguistic Society of Hong Kong, Jyutping scheme. The current trie’s later data updates are not fully traceable from published upstream build inputs.



OpenCC: the historical ToJyutping preprocessing script invokes OpenCC Traditional-to-Simplified conversion. OpenCC is distributed under Apache-2.0; exact historical Python package version was not pinned. Project: https://github.com/BYVoid/OpenCC.

Creative Commons Attribution 4.0 license terms: https://creativecommons.org/licenses/by/4.0/. Rime Cantonese source dictionary is CC BY 4.0; preserve its attribution separately from BSD-2-Clause code.
