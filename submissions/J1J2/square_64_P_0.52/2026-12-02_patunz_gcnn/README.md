# GCNN with Marshall-sign prefactor on J1J2/square_64_P_0.52

A group-convolutional state for the spin-1/2 J1-J2 Heisenberg model on the periodic 8 x 8 square lattice at
J2 = 0.52: log psi(x) = GCNN(x) + i pi N_up(A), where A is the sublattice of even x + y. The second term is the
Marshall sign of the unfrustrated model and the network learns the deviation from it. The network is NetKet's
`GCNN` over the full space group (translations and C4v, 512 elements) in the trivial representation: 6 layers
of 8 feature maps, complex parameters, complex output, 164,400 parameters. For N/2 even the prefactor is
invariant under the space group too, so the state is in the trivial representation.

It was trained with NetKet's `VMC_SR` (stochastic reconfiguration in its sample-space form) on the verifier's
own Hamiltonian (`qrec_verify/hamiltonians.py` at 382be16): 4096 samples per step from 1024 Metropolis chains
with exchange moves on the J1 and J2 bonds, 400 steps starting from our J2 = 0.48 parameters, learning rate 0.01 with cosine decay to 5 %, diagonal shift from 1e-3 to 1e-4. The optimisation starts from the checkpoint of our entry on `J1J2/square_64_P_0.48` (`checkpoints/square_64_P_0.48.msgpack` in the same repository).
The same model on the 4 x 4 lattice at J2 = 0.48 passes `op_verify.py ed-gate` with a relative error of 4e-5.
Code and checkpoint: https://github.com/patunz/qmbl-j1j2-square (Apache-2.0), with the training history, our two verifier scores and the
`ed-gate` output under `results/`.

## Measurement

`energy_per_site` and `sigma_per_site` come from NetKet's estimator after training, with the parameters
fixed: 65536 samples from 1024 chains, 4 sweeps of 64 exchange moves discarded per chain, error of the
mean from the chain statistics (split R-hat 1.0085). The raw output is in `log.txt`, together with the
training log and the output of `op_verify.py logpsi-check` (16 configurations, pass).

For reference, two `op_verify.py score` runs on our side (verifier 382be16, seeds 1 and 2, 65,536 samples
each) gave -0.494337(20) and -0.494335(23), combined -0.494336(15), `verified: true`. Both
have status `warn` and `qualified: true`. Gates that did not pass, seed 1: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0114); `tails` (Hill tail index 1.96 (sqrt-n 1.96, 0.1% 2.47)). Seed 2: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0126); `tails` (Hill tail index 1.84 (sqrt-n 1.84, 0.1% 2.07)).
A Hill tail index below 2 means the error bar may be underestimated. Every other gate passes.

QMBL lists no variational energy for this instance. The only row is an extrapolated tensor-product-state
value, -0.4941 per site, and our energy lies below it, so we expect a second measurement with a
different sampler.

## AI involvement

An AI system (Claude Fable 5.2 in Claude Code) chose the instance, wrote the state and the training script
and ran them. A person approved the compute spending and the submission.
