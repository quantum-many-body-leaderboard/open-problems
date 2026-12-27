# Bohm-Pines RPA backflow SJ (2D) on `HEG2D/square_21_P_21_0_75`

Twenty-one-electron spin-polarized 2D homogeneous electron gas (square box, r_s = 75) using an exact Bohm-Pines RPA-initialized cusp-exact Jastrow and periodic backflow ansatz.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track2-2026-12-23/square_21_P_21_0_75.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track2-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/48a7d4bffe900c3cf9cd12a68b51c50590d52c26/qmbl/qmbl-track2-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, Flax 0.12.6, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `flax:qmbl/code/track2_heg/heg_highrs_rpa_model.py:build` in the pinned repository or `flax:model.py:build` inside the ZIP, paired with `square_21_P_21_0_75.msgpack` (SHA-256 `4cc0c82e7d705e2f28b29cd29dc3e2237ae37f22d1e890f0bedeab59beef3a8e`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 2.1316282072803006e-13`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `3c7b00b94d1e41a0` agreed within 0.827σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/e) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.01349146 ± 3.60e-07 | 65536 | 89.8 s | warn (qualified: True) |
| 2 | -0.01349103 ± 3.71e-07 | 65536 | 53.8 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.01349125 ± 2.58e-07 Ha/e** (131,072 total samples). Improves on the listed variational target (VMC, -0.013457 Ha/e) by -0.034 mHa/e (33.16σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon, GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts (own scripts).
