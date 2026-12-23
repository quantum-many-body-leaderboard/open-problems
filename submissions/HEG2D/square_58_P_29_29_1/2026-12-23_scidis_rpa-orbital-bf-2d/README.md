# RPA-init orbital-backflow SJ (2D) on `HEG2D/square_58_P_29_29_1`

Fifty-eight-electron unpolarized 2D homogeneous electron gas (square box, r_s = 1) using an RPA-initialized expanded-star Jastrow, long-range and momentum-dependent orbital backflow, and damped stochastic reconfiguration.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track2-2026-12-23/square_58_P_29_29_1.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track2-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/48a7d4bffe900c3cf9cd12a68b51c50590d52c26/qmbl/qmbl-track2-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, Flax 0.12.6, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `flax:qmbl/code/track2_heg/heg_large_n_rpa_bf_model.py:build` in the pinned repository or `flax:model.py:build` inside the ZIP, paired with `square_58_P_29_29_1.msgpack` (SHA-256 `d66c2fc31ac147262cbdcfd48043be61ee33bd3fdfa22474b8229eb3e239ddf4`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 5.115907697472721e-13`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `c6bb6257138a5ab8` agreed within 0.561σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/e) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.20538217 ± 3.93e-05 | 65536 | 482.6 s | warn (qualified: True) |
| 2 | -0.20535101 ± 3.92e-05 | 65536 | 203.4 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.20536656 ± 2.78e-05 Ha/e** (131,072 total samples). Improves on the listed variational target (VMC, -0.201450 Ha/e) by -3.917 mHa/e (15.57σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon, Claude Opus 5.6 assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts (Claude Code).
