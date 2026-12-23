# Symmetry-projected cusp backflow on `Hsheet/square_4_O_R2.4_none`

Four-electron square H4 continuum wavefunction at R = 2.4 bohr with exact electron-nucleus and electron-electron Kato cusps, symmetry-projected multi-determinant backflow (519 parameters), trained with regularized SPRING-SR.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track3-2026-12-23/square_4_O_R2.4_none.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track3-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/1babadf395a6b27cc653879468b4bff0a2c1a4e5/qmbl/qmbl-track3-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `jax:qmbl/code/track3_hydrogen/hsheet4_r24_model.py:build` in the pinned repository or `jax:model.py:build` inside the ZIP, paired with `square_4_O_R2.4_none.npz` (SHA-256 `050451d7986d4fadd067f29a2005f7fcd4fa30e2121819770c0f44581b70bb11`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 1.7763568394002505e-15`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `bb139965e313f956` agreed within 0.620σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/atom) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.52821501 ± 1.05e-05 | 1048576 | 246.2 s | warn (qualified: True) |
| 2 | -0.52820581 ± 1.05e-05 | 1048576 | 105.6 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.52821042 ± 7.42e-06 Ha/atom** (2,097,152 total samples), improving on the listed variational target (VMC, -0.527630 Ha/atom) by **-580.42 µHa/atom** (74.17σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon and GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts and Codex CLI.
