# 16-det neural backflow (SPRING-SR) on `Hchain/chain_10_O_R1.6_none`

Ten-electron open H10 continuum wavefunction at R = 1.6 bohr using a 16-determinant neural backflow architecture with exact Kato cusps and smooth Slater envelopes, trained with SPRING-SR on A100.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track3-2026-12-23/chain_10_O_R1.6_none.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track3-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/1babadf395a6b27cc653879468b4bff0a2c1a4e5/qmbl/qmbl-track3-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `jax:qmbl/code/track3_hydrogen/hchain10_eq_model.py:build` in the pinned repository or `jax:model.py:build` inside the ZIP, paired with `chain_10_O_R1.6_none.npz` (SHA-256 `89cce71e3d756f75046efe44f8246c61be909609e87efec3c056537113c551b1`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 1.554312234475219e-14`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `9eb1a618973eec8c` agreed within 0.019σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/atom) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.56297922 ± 7.47e-06 | 1048576 | 716.2 s | warn (qualified: True) |
| 2 | -0.56297898 ± 9.93e-06 | 1048576 | 218.8 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.56297913 ± 5.97e-06 Ha/atom** (2,097,152 total samples), improving on the listed variational target (VMC, -0.562810 Ha/atom) by **-168.66 µHa/atom** (9.27σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon and GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts and Codex CLI.
