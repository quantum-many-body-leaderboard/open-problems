# RPA-init orbital-backflow SJ (3D) on `HEG3D/sc_66_P_33_33_1`

Sixty-six-electron unpolarized 3D homogeneous electron gas (simple cubic, r_s = 1) using an RPA-initialized expanded-star Jastrow, long-range and momentum-dependent orbital backflow, and damped stochastic reconfiguration.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track2-2026-12-23/sc_66_P_33_33_1.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track2-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/48a7d4bffe900c3cf9cd12a68b51c50590d52c26/qmbl/qmbl-track2-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, Flax 0.12.6, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `flax:qmbl/code/track2_heg/heg_large_n_rpa_bf_model.py:build` in the pinned repository or `flax:model.py:build` inside the ZIP, paired with `sc_66_P_33_33_1.msgpack` (SHA-256 `eb9563cbf8711fe55ec95b0354f452eb89d3155dd33600ba7cd6ecf9cb758990`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 2.5011104298755527e-12`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `0c868909b09db2d8` agreed within 1.322σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/e) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | 0.57093560 ± 2.41e-05 | 65536 | 1189.7 s | warn (qualified: True) |
| 2 | 0.57098266 ± 2.63e-05 | 65536 | 347.4 s | warn (qualified: True) |

Inverse-variance weighting gives **0.57095707 ± 1.77e-05 Ha/e** (131,072 total samples). Improves on the listed variational target (VMC, 0.574800 Ha/e) by -3.843 mHa/e (15.33σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon, Claude Opus 5.6 assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts (Claude Code).
