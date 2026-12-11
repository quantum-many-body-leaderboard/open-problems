# GCNN with Marshall-sign prefactor on J1J2/square_144_P_0.45

A group-convolutional state for the spin-1/2 J1-J2 Heisenberg model on the periodic 12 x 12 square lattice at
J2 = 0.45: log psi(x) = GCNN(x) + i pi N_up(A), where A is the sublattice of even x + y. The second term is the
Marshall sign of the unfrustrated model and the network learns the deviation from it. The network is NetKet's
`GCNN` over the full space group (translations and C4v, 1152 elements) in the trivial representation: 4 layers
of 8 feature maps, complex parameters, complex output, 222,368 parameters. For N/2 even the prefactor is
invariant under the space group too, so the state is in the trivial representation.

It was trained with NetKet's `VMC_SR` (stochastic reconfiguration in its sample-space form) on the verifier's
own Hamiltonian (`qrec_verify/hamiltonians.py` at 382be16): 2048 samples per step from 1024 Metropolis chains
with exchange moves on the J1 and J2 bonds, 300 steps from NetKet's default initialisation, learning rate 0.02 with cosine decay to 5 %, diagonal shift from 1e-2 to 1e-4.
The 6-layer model of the same family on the 4 x 4 lattice at J2 = 0.48 passes `op_verify.py ed-gate` with a relative error of 4e-5.
Code and checkpoint: https://github.com/patunz/qmbl-j1j2-square (Apache-2.0), with the training history, our two verifier scores and the
`ed-gate` output under `results/`.

## Measurement

`energy_per_site` and `sigma_per_site` come from NetKet's estimator after training, with the parameters
fixed: 32768 samples from 1024 chains, 4 sweeps of 144 exchange moves discarded per chain, error of the
mean from the chain statistics (split R-hat 1.0144). The raw output is in `log.txt`, together with the
training log and the output of `op_verify.py logpsi-check` (16 configurations, pass).

For reference, two `op_verify.py score` runs on our side (verifier 382be16, seeds 1 and 2, 65,536 samples
each) gave -0.509006(19) and -0.508952(20), combined -0.508980(14), `verified: true`. Both
have status `warn` and `qualified: true`. Gates that did not pass, seed 1: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0241); `tails` (Hill tail index 2.43 (sqrt-n 2.43, 0.1% 4.00)); `modes` (high-log|psi| chains 0.055 at +1.31, weight 0.754). Seed 2: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0239); `tails` (Hill tail index 2.31 (sqrt-n 2.31, 0.1% 3.56)); `modes` (high-log|psi| chains 0.078 at +1.16, weight 0.793).
The `modes` warning means that a few per cent of the chains sit at a log|psi| about 1.2 above the median, so
the sampler mixes slowly between regions of the state. Every other gate passes.

QMBL lists no variational energy for this instance. The only row is an extrapolated tensor-product-state
value, -0.5088 per site. Our energy lies below it, so we expect a second measurement with a
different sampler.

## AI involvement

An AI system (Claude Fable 5.2 in Claude Code) chose the instance, wrote the state and the training script
and ran them. A person approved the compute spending and the submission.
