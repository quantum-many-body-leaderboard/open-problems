# r_s-scaled backflow + 2p2h SJ (2D) on `HEG2D/square_18_P_9_9_2`

Eighteen-electron unpolarized 2D homogeneous electron gas (square box, r_s = 2) using dimensionless r/r_s-scaled two-stage periodic backflow, cusp-exact real/reciprocal + 3-body Jastrow, and 2p2h excitations.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track2-2026-12-23/square_18_P_9_9_2.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track2-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/48a7d4bffe900c3cf9cd12a68b51c50590d52c26/qmbl/qmbl-track2-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, Flax 0.12.6, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `flax:qmbl/code/track2_heg/heg_rs_scaled_bf_model.py:build` in the pinned repository or `flax:model.py:build` inside the ZIP, paired with `square_18_P_9_9_2.msgpack` (SHA-256 `6e4f743249b25481d33e59c6610ddac4034ef94edec930ecb828bbc9fd29bf53`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 9.556799795973347e-13`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `2ddaf6a60b3fbd3b` agreed within 0.417σ and combined with `verified: true`, `claim_ready: true`, `first_state_candidate: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/e) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.27191883 ± 2.93e-05 | 65536 | 129.9 s | warn (qualified: True) |
| 2 | -0.27193752 ± 3.39e-05 | 65536 | 80.2 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.27192684 ± 2.22e-05 Ha/e** (131,072 total samples). First verified variational state candidate on this open instance. Lies below projected estimates: FN-DMC, ph-AFQMC. QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon, GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts (own scripts).
