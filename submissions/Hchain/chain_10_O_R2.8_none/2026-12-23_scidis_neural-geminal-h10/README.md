# 4-neural-geminal Mott backflow on `Hchain/chain_10_O_R2.8_none`

Ten-electron stretched open H10 continuum wavefunction at R = 2.8 bohr using four learned 5x5 neural geminals on proton-centered atomic channels, bond-cut charge-fluctuation suppression, spin-flip and end-reflection symmetry, and exact isolated-contact Kato cusps.

## Reproduction

Download the [MIT archive](https://github.com/OleSpjeldnas/scidis-discoveries/releases/download/qmbl-track3-2026-12-23/chain_10_O_R2.8_none.zip) or [individual files](https://github.com/OleSpjeldnas/scidis-discoveries/releases/tag/qmbl-track3-2026-12-23). The [manifest](https://github.com/OleSpjeldnas/scidis-discoveries/blob/1babadf395a6b27cc653879468b4bff0a2c1a4e5/qmbl/qmbl-track3-2026-12-23.json) records SHA-256 digests for all code, checkpoints, and archives. Use [op-verify v1.14.1](https://github.com/quantum-many-body-leaderboard/verifier/tree/9e6849c0638d764c1d3d62969756640047bfc997) with JAX 0.8.3, NetKet 3.22.4, and double precision (`JAX_ENABLE_X64=1`). The state is `jax:qmbl/code/track3_hydrogen/hchain10_stretched_model.py:build` in the pinned repository or `jax:model.py:build` inside the ZIP, paired with `chain_10_O_R2.8_none.npz` (SHA-256 `cb3452728deb338f9b5afd8a6cc8ed7477fb9b25d35f21ef045573a9deeb3fec`). A separate CPU `op_verify.py logpsi-check` passed (`max_abs_dlog_abs = 1.7763568394002505e-14`, `max_abs_dphase = 0.0`). On Google Colab, the verifier ran in a child process with `QMBL_CHILD_SANDBOX=0`.

## Measurement

Two independent measurements of state `6e65eab122029369` agreed within 0.126σ and combined with `verified: true`, `claim_ready: true`, `new_record: true`, and `problems: []`.

| Seed | Energy ± sampling SE (Ha/atom) | Samples | Wall time | Status |
| --- | --- | ---: | ---: | --- |
| 1 | -0.53745343 ± 2.25e-06 | 1048576 | 772.3 s | warn (qualified: True) |
| 2 | -0.53745384 ± 2.38e-06 | 1048576 | 244.5 s | warn (qualified: True) |

Inverse-variance weighting gives **-0.53745362 ± 1.64e-06 Ha/atom** (2,097,152 total samples), improving on the listed variational target (VMC, -0.537056 Ha/atom) by **-397.56 µHa/atom** (7.27σ combined). QMBL will independently remeasure the state.

## AI involvement

Ole Spjeldnas directed the project. Gemini 4 Neon and GPT-6.3 Astra assisted with ansatz design, diagnostics, Colab A100 orchestration, verification, and submission packaging using scidis scripts and Codex CLI.
