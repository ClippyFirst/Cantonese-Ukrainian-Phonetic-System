# Third-party notices

## `traditional-to-simplified.json`

This generated character-variant map is derived from `@pinyin-pro/data` 1.3.1, package `packages/pinyin-pro-data/json/traditional.json`, maintained at https://github.com/chinese-data/pinyin-pro-data. The package's `package.json` declares the ISC license. The notice below preserves the ISC text and upstream copyright attribution.

ISC License

Copyright (c) 2024 Chinese-Data

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

The JSON file is generated from the pinned npm dependency by `npm run generate:data`; do not edit it manually.


## ToJyutping runtime — source code and bundled trie data

- JavaScript package: `to-jyutping@3.1.1`, BSD-2-Clause code license; npm tarball integrity: `sha512-8dqSOTbYC5pBs1DQtC9olmFLhf/pzKqxMfQLRUYu1BXXtWgqyS8dSFy9mHuF0cHjgjtX86pCBvGIvKzzlVM6lw==`.
- Python package: `ToJyutping==3.2.0`, upstream repository https://github.com/CanCLID/ToJyutping, BSD-2-Clause code license.
- The upstream pre-trie `preprocess.py` downloads Rime's `jyut6ping3.dict.yaml` at commit `5b6d334a878af8cdb180bb48408fae7cf839da1c`, selects readings by dictionary frequency (default 0.07; frequency tie-break favors tone 2), and creates Simplified forms with OpenCC. The pinned Rime source file is CC BY 4.0; Rime's `LICENSE-CC-BY` blob is `f987f3daa1f8637793144323bcd10e330b8db97c`.
- The generated trie is a derivative of Rime dictionary data, not merely source code. The current ToJyutping repository declares BSD-2-Clause, while the historical preprocessor's Rime input is CC BY 4.0. Treat code and data separately; do not describe the trie as BSD-only.
- The historical dictionary preprocessor and source commit are recoverable, but the exact trie serialization/build script and a pinned OpenCC version are not present in the current upstream tree. Source lineage is materially traced, but byte-for-byte reproducibility is not verified. This project consumes the pinned upstream package and does not copy or modify its trie.

Attribution: CanCLID, *ToJyutping*, https://github.com/CanCLID/ToJyutping; Rime Cantonese, `jyut6ping3.dict.yaml`, commit `5b6d334a878af8cdb180bb48408fae7cf839da1c`, https://github.com/rime/rime-cantonese; Linguistic Society of Hong Kong Jyutping scheme. The selected Jyutping is passed through this project's own parser, IPA adapter and IPA-keyed Ukrainian proposal tables.



Historical licensing clarification: ToJyutping's pre-trie parent repository used CC BY 4.0; the trie-replacement commit changed its repository license to BSD-2-Clause. The underlying Rime Cantonese dictionary is CC BY 4.0, and the old preprocessor invokes OpenCC (Apache-2.0) without pinning the exact package version. See https://creativecommons.org/licenses/by/4.0/ and https://github.com/BYVoid/OpenCC. Preserve data-layer attribution separately from code licensing.
