# Exact-cusp 3A2g triplet backflow on `Hsheet/square_4_O_R1_none`

Four-electron square H4 continuum 3A2g triplet wavefunction at R = 1.0 bohr featuring an exact unlike-spin angular Kato cusp contraction (cusp defect 1.34e-9), symmetry-projected neural backflow, and exact second-order JAX export.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track3-2026-12-23/square_4_O_R1_none.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track3-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/1babadf395a6b27cc653879468b4bff0a2c1a4e5/qmbl/qmbl-track3-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `jax:qmbl/code/track3_hydrogen/hsheet4_r1_model.py:build` in the pinned repository or `jax:model.py:build` inside the ZIP, paired with `square_4_O_R1_none.npz` (SHA-256 `c6fc8e003f76f6707d3191544639c01ded2780729cd3ef99c61bc027eb08d5ed`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 1.865174681370263e-14`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `11599c3cc0f6381d` agreed within 2.413σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/atom) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.35970368 ± 2.11e-06 | 1048576 | 1984.2 s | warn (qualified: True) |
| 2 | -0.35971090 ± 2.12e-06 | 1048576 | 262.4 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.35970727 ± 1.50e-06 Ha/atom** (2,097,152 total samples), improving on the listed variational target (VMC, -0.359701 Ha/atom) by **-6.02 µHa/atom** (3.35σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon and GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts and Codex CLI.
