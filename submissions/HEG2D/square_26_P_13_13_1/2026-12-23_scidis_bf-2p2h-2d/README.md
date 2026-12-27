# Two-stage backflow + 2p2h SJ (2D) on `HEG2D/square_26_P_13_13_1`

Twenty-six-electron unpolarized 2D homogeneous electron gas (square box, r_s = 1) using two-stage smooth periodic backflow, cusp-exact real/reciprocal + 3-body Gram Jastrow, and C4v-symmetrized 2p2h excitations.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track2-2026-12-23/square_26_P_13_13_1.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track2-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/48a7d4bffe900c3cf9cd12a68b51c50590d52c26/qmbl/qmbl-track2-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, Flax 0.12.6, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `flax:qmbl/code/track2_heg/heg2d_2p2h_bf_model.py:build` in the pinned repository or `flax:model.py:build` inside the ZIP, paired with `square_26_P_13_13_1.msgpack` (SHA-256 `664233c908e9d03121d6707c6707661df604c387b495146842c032a4b08a0868`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 4.263256414560601e-14`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `66f19ce242e0de1a` agreed within 1.273σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/e) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.19777595 ± 7.86e-05 | 65536 | 188.1 s | warn (qualified: True) |
| 2 | -0.19762165 ± 9.23e-05 | 65536 | 94.0 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.19771112 ± 5.98e-05 Ha/e** (131,072 total samples). Improves on the listed variational target (VMC, -0.192150 Ha/e) by -5.561 mHa/e (21.63σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon, GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts (own scripts).
