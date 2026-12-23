# r_s-scaled backflow + 2p2h SJ (2D) on `HEG2D/square_26_P_13_13_0.1`

Twenty-six-electron unpolarized 2D homogeneous electron gas (square box, r_s = 0.1) using dimensionless r/r_s-scaled two-stage periodic backflow, cusp-exact real/reciprocal + 3-body Jastrow, and 2p2h excitations.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track2-2026-12-23/square_26_P_13_13_0.1.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track2-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/48a7d4bffe900c3cf9cd12a68b51c50590d52c26/qmbl/qmbl-track2-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, Flax 0.12.6, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `flax:qmbl/code/track2_heg/heg_rs_scaled_bf_model.py:build` in the pinned repository or `flax:model.py:build` inside the ZIP, paired with `square_26_P_13_13_0.1.msgpack` (SHA-256 `f44018e03e82d41e89945d69b3c31f15e67945fc09079d26fa3f6f303d1207c8`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 1.8953727476400672e-12`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `f5b1b43027bbfa72` agreed within 1.253σ and combined with `verified: true`, `claim_ready: true`, `first_state_candidate: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/e) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | 45.81127181 ± 1.08e-03 | 65536 | 122.3 s | pass (qualified: True) |
| 2 | 45.81335720 ± 1.27e-03 | 65536 | 94.0 s | warn (qualified: True) |

Inverse-variance weighting gives **45.81214642 ± 8.21e-04 Ha/e** (131,072 total samples). First verified variational state candidate on this open instance. Lies below projected estimates: ph-AFQMC. QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon, GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts (own scripts).
