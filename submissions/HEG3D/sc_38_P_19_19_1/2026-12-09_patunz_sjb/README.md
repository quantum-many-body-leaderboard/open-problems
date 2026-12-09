# Slater-Jastrow-backflow on HEG3D/sc_38_P_19_19_1

The Slater-Jastrow-backflow state of our entry on `HEG2D/square_26_P_13_13_1`, carried to the 3D electron gas
(`state3d.py`): rs = 1, paramagnetic, N = 38 (19 up, 19 down), simple cubic cell, Gamma twist. The
Slater part is two determinants of real plane-wave orbitals (1, cos k.y, sin k.y over the closed shell of each
spin) evaluated at backflow coordinates y_i = r_i + sum_j eta(r_ij) d_ij. The Jastrow factor is a pair term
u(r) and a plane-wave term on the first four shells of G. u and eta are polynomials times (r - L/2)^3 for
r < L/2 and zero beyond, one per spin channel, so both are C^2 and only the nearest image enters; u satisfies
the 3D cusp conditions (du/dr(0) = 1/2 for antiparallel spins, 1/4 for parallel ones). 36 parameters in all.

The parameters were optimised by stochastic reconfiguration (20 all-electron moves per iteration, relative
diagonal shift 1e-3, trust region 0.02 on the step, learning rate 0.01): 400 iterations with 2048 chains
on the GPU, starting from a repulsive pair term of range ~ rs^(3/4) (`init_params` in `state3d.py`).
The local energy used in training is the verifier's own: its Ewald sum and its forward-Laplacian kinetic
energy (qrec_verify/continuum.py at 382be16).
Code and checkpoint: https://github.com/patunz/qmbl-heg2d (Apache-2.0), with the training log and our two verifier scores under
`results/sc_38_P_19_19_1/`.

## Measurement

`energy_per_site` and `sigma_per_site` come from 200 blocks after training with the parameters fixed.
Each block is the mean local energy over 2048 chains after 20 all-electron Gaussian moves at about 50 %
acceptance. sigma is the largest standard error over successive pairwise blocking levels. The raw output
is in `log.txt`, together with the output of `op_verify.py logpsi-check` (16 configurations, max
|d log|psi|| 0, max phase difference 0).

For reference, two `op_verify.py score` runs on our side (verifier 382be16, seeds 1 and 2, 65,536 samples
each) gave 0.525875(95) and 0.525760(95), combined 0.525818(67), agreement 0.85 sigma,
`verified: true`, `first_state_candidate: true`. Seed 1: status `warn`, gates that did not pass: `thermalisation` (Geweke z +0.32, halves z -0.01, MSER cut 12.7% (z -0.27)). Seed 2: status `warn`, gates that did not pass: `tails` (Hill tail index 2.81 (sqrt-n 3.49, 0.1% 2.81)).

The instance lists no variational energy. The verifier reports no listed estimate above this energy.

## AI involvement

An AI system wrote the state and the optimiser (Claude Opus 5.5 in Claude Code for the 2D state, Claude
Fable 5.2 in Claude Code for the 3D one) and chose the instance, ran the optimisation and prepared this entry
(Claude Fable 5.2 in Claude Code). A person approved the compute spending and the submission.
