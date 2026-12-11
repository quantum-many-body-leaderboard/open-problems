# Slater-Jastrow-backflow on HEG3D/sc_14_P_7_7_80

The Slater-Jastrow-backflow state of our entry on `HEG2D/square_26_P_13_13_1`, carried to the 3D electron gas
(`state3d.py`): rs = 80, paramagnetic, N = 14 (7 up, 7 down), simple cubic cell, Gamma twist. The
Slater part is two determinants of real plane-wave orbitals (1, cos k.y, sin k.y over the closed shell of each
spin) evaluated at backflow coordinates y_i = r_i + sum_j eta(r_ij) d_ij. The Jastrow factor is a pair term
u(r) and a plane-wave term on the first four shells of G. u and eta are polynomials times (r - L/2)^3 for
r < L/2 and zero beyond, one per spin channel, so both are C^2 and only the nearest image enters; u satisfies
the 3D cusp conditions (du/dr(0) = 1/2 for antiparallel spins, 1/4 for parallel ones). 36 parameters in all.

The parameters were optimised by stochastic reconfiguration (20 all-electron moves per iteration, relative
diagonal shift 1e-3, trust region 0.02 on the step, learning rate 0.05): 2000 iterations with 4096 chains
on the GPU, starting from a repulsive pair term of range ~ rs^(3/4) (`init_params` in `state3d.py`).
The local energy used in training is the verifier's own: its Ewald sum and its forward-Laplacian kinetic
energy (qrec_verify/continuum.py at 382be16).
Code and checkpoint: https://github.com/patunz/qmbl-heg2d (Apache-2.0), with the training log and our two verifier scores under
`results/sc_14_P_7_7_80/`.

## Measurement

`energy_per_site` and `sigma_per_site` come from 200 blocks after training with the parameters fixed.
Each block is the mean local energy over 4096 chains after 20 all-electron Gaussian moves at about 50 %
acceptance. sigma is the largest standard error over successive pairwise blocking levels. The raw output
is in `log.txt`, together with the output of `op_verify.py logpsi-check` (16 configurations, max
|d log|psi|| 0, max phase difference 0).

For reference, two `op_verify.py score` runs on our side (verifier 382be16, seeds 1 and 2, 65,536 samples
each) gave -0.0092619(22) and -0.0092551(21), combined -0.0092585(15), agreement 2.21 sigma,
`verified: true`, `first_state_candidate: true`. Seed 1: status `warn`, gates that did not pass: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0131). Seed 2: status `warn`, gates that did not pass: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0116).

The instance lists no variational energy. The verifier reports that this energy is below the listed CCD value -0.008040 (extrapolated). We read those values as estimates and not as variational bounds, and we expect a second measurement.

## AI involvement

An AI system wrote the state and the optimiser (Claude Opus 5.5 in Claude Code for the 2D state, Claude
Fable 5.2 in Claude Code for the 3D one) and chose the instance, ran the optimisation and prepared this entry
(Claude Fable 5.2 in Claude Code). A person approved the compute spending and the submission.
