# Slater-Jastrow-backflow on HEG2D/square_26_P_13_13_10

The Slater-Jastrow-backflow state of our entry on `HEG2D/square_26_P_13_13_1`, on the 2D electron gas at
rs = 10, paramagnetic, N = 26 (13 up, 13 down), square cell, Gamma twist. The Slater part is two determinants of real plane-wave orbitals
(1, cos k.y, sin k.y over the closed shell of each spin) evaluated at backflow coordinates
y_i = r_i + sum_j eta(r_ij) d_ij. The Jastrow factor is a pair term u(r) and a plane-wave term on the first
four shells of G. u and eta are polynomials times (r - L/2)^3 for r < L/2 and zero beyond, one per spin
channel, so both are C^2 and only the nearest image enters; u satisfies the 2D cusp conditions
(du/dr(0) = 1 for antiparallel spins, 1/3 for parallel ones). 36 parameters in all.

The parameters were optimised by stochastic reconfiguration (20 all-electron moves per iteration, relative
diagonal shift 1e-3, trust region on the step): 400 iterations with 1024 chains on a CPU (Intel Core Ultra 5 125H), then 800 with 4096 chains on the GPU, starting from a repulsive pair term of range ~ sqrt(rs) (`init_params` in `state.py`; the cusp term alone is attractive on the scale of the cell and makes the electrons clump at low density).
The local energy used in training is the verifier's own: its Ewald sum and its forward-Laplacian kinetic
energy (qrec_verify/continuum.py at 382be16).
Code and checkpoint: https://github.com/patunz/qmbl-heg2d (Apache-2.0), with the training log and our two verifier scores under
`results/square_26_P_13_13_10/`.

## Measurement

`energy_per_site` and `sigma_per_site` come from 400 blocks after training with the parameters fixed.
Each block is the mean local energy over 4096 chains after 20 all-electron Gaussian moves at about 50 %
acceptance. sigma is the largest standard error over successive pairwise blocking levels. The raw output
is in `log.txt`, together with the output of `op_verify.py logpsi-check` (16 configurations, max
|d log|psi|| 0, max phase difference 0).

For reference, two `op_verify.py score` runs on our side (verifier 382be16, seeds 1 and 2, 65,536 samples
each) gave -0.0853415(65) and -0.0853414(74), combined -0.0853415(49), agreement 0.01 sigma,
`verified: true`, `new_record: true`. Seed 1: status `warn`, gates that did not pass: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0121); `tails` (Hill tail index 2.66 (sqrt-n 2.66, 0.1% 3.39)). Seed 2: status `warn`, gates that did not pass: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0127).

The listed variational energy is -0.08433 (VMC; B. Tanatar & D. M. Ceperley).

## AI involvement

An AI system wrote the state and the optimiser (Claude Opus 5.5 in Claude Code, for our first entry) and
chose the instance, ran the optimisation and prepared this entry (Claude Fable 5.2 in Claude Code). A person
approved the compute spending and the submission.
