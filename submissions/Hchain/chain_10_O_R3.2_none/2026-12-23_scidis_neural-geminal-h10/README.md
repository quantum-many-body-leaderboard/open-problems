# 4-neural-geminal Mott backflow on `Hchain/chain_10_O_R3.2_none`

Ten-electron stretched open H10 continuum wavefunction at R = 3.2 bohr using four learned 5x5 neural geminals on proton-centered atomic channels, bond-cut charge-fluctuation suppression, spin-flip and end-reflection symmetry, and exact isolated-contact Kato cusps.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track3-2026-12-23/chain_10_O_R3.2_none.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track3-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/1babadf395a6b27cc653879468b4bff0a2c1a4e5/qmbl/qmbl-track3-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `jax:qmbl/code/track3_hydrogen/hchain10_stretched_model.py:build` in the pinned repository or `jax:model.py:build` inside the ZIP, paired with `chain_10_O_R3.2_none.npz` (SHA-256 `df8199ed8794edf04bc91f7c930046d43f7b0e783d9da9a80402201e30fff30f`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 2.1316282072803006e-14`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `cf765aef9150a0e5` agreed within 0.003σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/atom) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.52499584 ± 2.52e-06 | 1048576 | 773.6 s | warn (qualified: True) |
| 2 | -0.52499584 ± 2.32e-06 | 1048576 | 271.8 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.52499584 ± 1.71e-06 Ha/atom** (2,097,152 total samples), improving on the listed variational target (VMC, -0.524468 Ha/atom) by **-527.56 µHa/atom** (7.21σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon and GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts and Codex CLI.
