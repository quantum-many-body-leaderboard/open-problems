# 16-det neural backflow (SPRING-SR) on `Hchain/chain_10_O_R2_none`

Ten-electron open H10 continuum wavefunction at R = 2.0 bohr using a 16-determinant neural backflow architecture with exact Kato cusps and smooth Slater envelopes, trained with SPRING-SR on A100.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track3-2026-12-23/chain_10_O_R2_none.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track3-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/1babadf395a6b27cc653879468b4bff0a2c1a4e5/qmbl/qmbl-track3-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `jax:qmbl/code/track3_hydrogen/hchain10_eq_model.py:build` in the pinned repository or `jax:model.py:build` inside the ZIP, paired with `chain_10_O_R2_none.npz` (SHA-256 `e836bb7adf5ed2ee297652586ca8e96b627e5cc5381ee2af106deaa1b11ee861`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 8.881784197001252e-15`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `6884954be3fbe459` agreed within 0.146σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/atom) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.56388646 ± 7.02e-06 | 1048576 | 718.5 s | warn (qualified: True) |
| 2 | -0.56388469 ± 9.90e-06 | 1048576 | 240.0 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.56388587 ± 5.73e-06 Ha/atom** (2,097,152 total samples), improving on the listed variational target (VMC, -0.563651 Ha/atom) by **-234.73 µHa/atom** (9.45σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon and GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts and Codex CLI.
