# Third-party notices

This file records notices for third-party software and data used by the experimental Cantonese pipeline. It supplements, and does not replace, the upstream license texts.

## ToJyutping JavaScript package

- Package: `to-jyutping@3.1.1` (pinned in `package-lock.json`)
- Source: https://github.com/CanCLID/to-jyutping
- License: BSD 2-Clause
- Copyright: Copyright (c) 2024 Cantonese Computational Linguistics Infrastructure Development Workgroup. All rights reserved.
- Use: runtime Cantonese text-to-Jyutping resolution, including word and character candidates. The package includes the trie in its compiled distribution.

The upstream repository's root LICENSE and package metadata both identify BSD 2-Clause. This license permits redistribution in source and binary forms, subject to the conditions below. For binary redistribution, reproduce this notice in documentation or other materials.

BSD 2-Clause License

Copyright (c) 2024 Cantonese Computational Linguistics Infrastructure Development Workgroup
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

## Known upstream data lineage and attribution

The repository's source audit traces the pre-trie ToJyutping data pipeline to the Rime Cantonese dictionary at pinned commit `5b6d334a878af8cdb180bb48408fae7cf839da1c`, with frequency-based reading selection and OpenCC Traditional-to-Simplified conversion. The Rime source dictionary is licensed CC BY 4.0. The historical preprocessing also invokes OpenCC, which is licensed Apache-2.0. The upstream ToJyutping project is BSD-2-Clause.

Attribution for the known Rime-derived material:
- CanCLID, *ToJyutping*: https://github.com/CanCLID/ToJyutping
- CanCLID / Rime Cantonese, *jyut6ping3.dict.yaml*, commit `5b6d334a878af8cdb180bb48408fae7cf839da1c`: https://github.com/rime/rime-cantonese
- Linguistic Society of Hong Kong, Jyutping scheme and character readings: https://github.com/lshk-org/jyutping-table
- OpenCC: https://github.com/BYVoid/OpenCC

Rime Cantonese's main dictionary content is published under Creative Commons Attribution 4.0 International (CC BY 4.0); the separate `jyut6ping3.maps` file is under Open Data Commons Open Database License 1.0 and is not asserted here as an input to this dependency. The LSHK Jyutping character table is CC BY 4.0. OpenCC is Apache-2.0. License terms:
- CC BY 4.0: https://creativecommons.org/licenses/by/4.0/
- Apache-2.0: https://www.apache.org/licenses/LICENSE-2.0

This project adapts and integrates the known Cantonese pronunciation lineage in an experimental text → Jyutping → IPA → Ukrainian workflow. Changes include software integration, IPA adaptation, and Ukrainian-target mapping. Attribution is retained here and must accompany any binary distribution containing the ToJyutping dependency.

## Exact-provenance limitation

The current upstream trie was updated after its initial replacement. The source audit identifies later upstream trie-data commits `448624d6092d4573e0b8d252152d550727e56441` (2024-08-16) and `9b1a4a1977286228f5ebdae595fed656b0b7ee20` (2024-09-24), but those commits do not include source dictionary snapshots or the complete generator. The precise encoder and historical OpenCC package version are also not pinned.

Therefore:
- The published `to-jyutping@3.1.1` package is identified as BSD-2-Clause and may be used/redistributed subject to that license's conditions.
- Known Rime-derived material is attributed under CC BY 4.0, and the historical OpenCC transformation is acknowledged under Apache-2.0.
- Exact entry-by-entry provenance and a byte-identical rebuild of the current trie remain PARTIAL. This is a reproducibility/provenance limitation, not a conclusion that the entire published package is non-redistributable.
- No claim is made that every current trie entry has been independently traced to a particular source snapshot.

The project's own source code remains governed by the repository's root `LICENSE`. These notices do not relicense third-party materials or provide legal advice.

<!-- This public copy is included in the Vite output; keep it synchronized with the repository-root THIRD_PARTY_NOTICES.md. -->
