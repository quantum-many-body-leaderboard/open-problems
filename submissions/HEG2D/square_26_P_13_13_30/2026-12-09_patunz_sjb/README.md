# Slater-Jastrow-backflow on HEG2D/square_26_P_13_13_30

The Slater-Jastrow-backflow state of our entry on `HEG2D/square_26_P_13_13_1`, on the 2D electron gas at
rs = 30, paramagnetic, N = 26 (13 up, 13 down), square cell, Gamma twist. The Slater part is two determinants of real plane-wave orbitals
(1, cos k.y, sin k.y over the closed shell of each spin) evaluated at backflow coordinates
y_i = r_i + sum_j eta(r_ij) d_ij. The Jastrow factor is a pair term u(r) and a plane-wave term on the first
four shells of G. u and eta are polynomials times (r - L/2)^3 for r < L/2 and zero beyond, one per spin
channel, so both are C^2 and only the nearest image enters; u satisfies the 2D cusp conditions
(du/dr(0) = 1 for antiparallel spins, 1/3 for parallel ones). 36 parameters in all.

The parameters were optimised by stochastic reconfiguration (20 all-electron moves per iteration, relative
diagonal shift 1e-3, trust region on the step): 1500 iterations, starting from a repulsive pair term of range ~ sqrt(rs) (`init_params` in `state.py`; the cusp term alone is attractive on the scale of the cell and makes the electrons clump at low density).
The local energy used in training is the verifier's own: its Ewald sum and its forward-Laplacian kinetic
energy (qrec_verify/continuum.py at 382be16).
Code and checkpoint: https://github.com/patunz/qmbl-heg2d (Apache-2.0), with the training log and our two verifier scores under
`results/square_26_P_13_13_30/`.

## Measurement

`energy_per_site` and `sigma_per_site` come from 400 blocks after training with the parameters fixed.
Each block is the mean local energy over 4096 chains after 20 all-electron Gaussian moves at about 50 %
acceptance. sigma is the largest standard error over successive pairwise blocking levels. The raw output
is in `log.txt`, together with the output of `op_verify.py logpsi-check` (16 configurations, max
|d log|psi|| 0, max phase difference 0).

For reference, two `op_verify.py score` runs on our side (verifier 382be16, seeds 1 and 2, 65,536 samples
each) gave -0.0318480(21) and -0.0318537(20), combined -0.0318510(15), agreement 1.98 sigma,
`verified: true`, `new_record: true`. Seed 1: status `warn`, gates that did not pass: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0250); `modes` (high-log|psi| chains 0.016 at +1.02, weight 0.119). Seed 2: status `warn`, gates that did not pass: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0252); `modes` (high-log|psi| chains 0.016 at +1.25, weight 0.191).

The listed variational energy is -0.031655 (VMC; B. Tanatar & D. M. Ceperley).

## AI involvement

An AI system wrote the state and the optimiser (Claude Opus 5.5 in Claude Code, for our first entry) and
chose the instance, ran the optimisation and prepared this entry (Claude Fable 5.2 in Claude Code). A person
approved the compute spending and the submission.
