# Orbital-backflow SJ (3D) on `HEG3D/sc_14_P_7_7_2`

Fourteen-electron unpolarized 3D homogeneous electron gas (simple cubic, r_s = 2) using a 114-parameter momentum-dependent orbital backflow and cusp-exact real/reciprocal Jastrow ansatz.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track2-2026-12-23/sc_14_P_7_7_2.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track2-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/48a7d4bffe900c3cf9cd12a68b51c50590d52c26/qmbl/qmbl-track2-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, Flax 0.12.6, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `flax:qmbl/code/track2_heg/heg3d_orbital_bf_rs2_model.py:build` in the pinned repository or `flax:model.py:build` inside the ZIP, paired with `sc_14_P_7_7_2.msgpack` (SHA-256 `9a819d14cb39c8c6124bc1dd0c2559d79474961c083c9fe94173bb487d337466`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 2.1316282072803006e-14`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `46a1dd9172bb4778` agreed within 0.355σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/e) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.00854138 ± 1.67e-05 | 65536 | 73.7 s | warn (qualified: True) |
| 2 | -0.00855061 ± 2.00e-05 | 65536 | 66.9 s | pass (qualified: True) |

Inverse-variance weighting gives **-0.00854517 ± 1.28e-05 Ha/e** (131,072 total samples). Improves on the listed variational target (VMC, -0.008428 Ha/e) by -0.118 mHa/e (9.18σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon, GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts (own scripts).
