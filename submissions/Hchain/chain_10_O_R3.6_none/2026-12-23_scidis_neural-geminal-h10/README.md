# 4-neural-geminal Mott backflow on `Hchain/chain_10_O_R3.6_none`

Ten-electron stretched open H10 continuum wavefunction at R = 3.6 bohr using four learned 5x5 neural geminals on proton-centered atomic channels, bond-cut charge-fluctuation suppression, spin-flip and end-reflection symmetry, and exact isolated-contact Kato cusps.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track3-2026-12-23/chain_10_O_R3.6_none.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track3-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/1babadf395a6b27cc653879468b4bff0a2c1a4e5/qmbl/qmbl-track3-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `jax:qmbl/code/track3_hydrogen/hchain10_stretched_model.py:build` in the pinned repository or `jax:model.py:build` inside the ZIP, paired with `chain_10_O_R3.6_none.npz` (SHA-256 `925f38223ebf0782ac2477f15a4cb1f5ef03e521ca00f3c7d18beef67393bfba`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 2.1316282072803006e-14`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `4cd2fba25ed7f12f` agreed within 1.597σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/atom) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.51557708 ± 2.46e-06 | 1048576 | 883.9 s | warn (qualified: True) |
| 2 | -0.51557099 ± 2.91e-06 | 1048576 | 271.0 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.51557455 ± 1.88e-06 Ha/atom** (2,097,152 total samples), improving on the listed variational target (VMC, -0.514968 Ha/atom) by **-606.55 µHa/atom** (171.39σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon and GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts and Codex CLI.
