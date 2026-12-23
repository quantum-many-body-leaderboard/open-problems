# Orbital-backflow SJ (3D) on `HEG3D/sc_14_P_7_7_1`

Fourteen-electron unpolarized 3D homogeneous electron gas (simple cubic, r_s = 1) using a 114-parameter momentum-dependent orbital backflow and cusp-exact real/reciprocal Jastrow ansatz.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track2-2026-12-23/sc_14_P_7_7_1.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track2-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/48a7d4bffe900c3cf9cd12a68b51c50590d52c26/qmbl/qmbl-track2-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, Flax 0.12.6, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `flax:qmbl/code/track2_heg/heg3d_orbital_bf_rs1_model.py:build` in the pinned repository or `flax:model.py:build` inside the ZIP, paired with `sc_14_P_7_7_1.msgpack` (SHA-256 `993b2e4a8310e1b61760b793cf06515c8f0a9134d7e4b077a01614c9b5e8ac82`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 1.3855583347321954e-13`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `d4e8eb5ae62fe9af` agreed within 0.175σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/e) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | 0.56868373 ± 3.25e-05 | 65536 | 73.6 s | pass (qualified: True) |
| 2 | 0.56867476 ± 3.95e-05 | 65536 | 44.5 s | warn (qualified: True) |

Inverse-variance weighting gives **0.56868010 ± 2.51e-05 Ha/e** (131,072 total samples). Improves on the listed variational target (VMC, 0.568851 Ha/e) by -0.171 mHa/e (6.78σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon, GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts (own scripts).
