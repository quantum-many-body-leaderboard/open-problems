# DMRG-to-MPS (chi=64, JAX) on `Hchain/chain_16_O_R1.51178_sto3g`

Sixteen-atom open H16 chain in the STO-3G basis (R = 1.51178 bohr) represented as a frozen bond-dimension chi=64 DMRG matrix product state exported as a standalone FP64 JAX log-amplitude evaluator.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track3-2026-12-23/chain_16_O_R1.51178_sto3g.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track3-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/1babadf395a6b27cc653879468b4bff0a2c1a4e5/qmbl/qmbl-track3-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `jax:qmbl/code/track3_hydrogen/mps_jax.py:build` in the pinned repository or `jax:mps_jax.py:build` inside the ZIP, paired with `chain_16_O_R1.51178_sto3g.npz` (SHA-256 `c1a80bc49e7ca8decc7f90b6438863286de5a6cc3a2da3cba4c2233d7d31d993`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 0.0`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `7503c451190d488e` agreed within 0.160σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/atom) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.52545603 ± 1.86e-06 | 131072 | 680.8 s | warn (qualified: True) |
| 2 | -0.52545560 ± 1.90e-06 | 131072 | 1314.0 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.52545582 ± 1.33e-06 Ha/atom** (262,144 total samples), improving on the listed variational target (VQE, -0.525227 Ha/atom) by **-228.95 µHa/atom** (172.51σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon and GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts and Codex CLI.
