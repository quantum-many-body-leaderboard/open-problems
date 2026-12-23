# r_s-scaled backflow + 2p2h SJ (3D) on `HEG3D/sc_66_P_33_33_2`

Sixty-six-electron unpolarized 3D homogeneous electron gas (simple cubic, r_s = 2) using dimensionless r/r_s-scaled two-stage periodic backflow, cusp-exact real/reciprocal + 3-body Jastrow, and 2p2h excitations.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track2-2026-12-23/sc_66_P_33_33_2.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track2-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/48a7d4bffe900c3cf9cd12a68b51c50590d52c26/qmbl/qmbl-track2-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, Flax 0.12.6, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `flax:qmbl/code/track2_heg/heg_rs_scaled_bf_model.py:build` in the pinned repository or `flax:model.py:build` inside the ZIP, paired with `sc_66_P_33_33_2.msgpack` (SHA-256 `52b6b8b50f86889e83f7f593ed006d5c8b8a6052d45c95600902610da639cb49`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 3.979039320256561e-13`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `53f632d94012f180` agreed within 0.064σ and combined with `verified: true`, `claim_ready: true`, `first_state_candidate: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/e) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | 0.00273545 ± 7.92e-05 | 65536 | 872.2 s | pass (qualified: True) |
| 2 | 0.00274252 ± 7.80e-05 | 65536 | 311.0 s | pass (qualified: True) |

Inverse-variance weighting gives **0.00273904 ± 5.55e-05 Ha/e** (131,072 total samples). First verified variational state candidate on this open instance. QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon, GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts (own scripts).
