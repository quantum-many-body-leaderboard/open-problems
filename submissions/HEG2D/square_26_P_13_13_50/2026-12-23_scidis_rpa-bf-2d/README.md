# Bohm-Pines RPA backflow SJ (2D) on `HEG2D/square_26_P_13_13_50`

Twenty-six-electron unpolarized 2D homogeneous electron gas (square box, r_s = 50) using an exact Bohm-Pines RPA-initialized cusp-exact Jastrow and periodic backflow ansatz.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track2-2026-12-23/square_26_P_13_13_50.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track2-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/48a7d4bffe900c3cf9cd12a68b51c50590d52c26/qmbl/qmbl-track2-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, Flax 0.12.6, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `flax:qmbl/code/track2_heg/heg_highrs_rpa_model.py:build` in the pinned repository or `flax:model.py:build` inside the ZIP, paired with `square_26_P_13_13_50.msgpack` (SHA-256 `54cfb8beeab3f06798537176d0241d2dfdd4be1723a5593dd3eecf16336e7a8a`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 1.1937117960769683e-12`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `9f73b7c7b2a9d458` agreed within 0.523σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/e) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.01979107 ± 7.43e-07 | 65536 | 80.1 s | warn (qualified: True) |
| 2 | -0.01979165 ± 8.19e-07 | 65536 | 70.5 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.01979133 ± 5.50e-07 Ha/e** (131,072 total samples). Improves on the listed variational target (VMC, -0.019659 Ha/e) by -0.132 mHa/e (32.77σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon, GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts (own scripts).
