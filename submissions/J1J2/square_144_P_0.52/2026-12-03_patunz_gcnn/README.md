# GCNN with Marshall-sign prefactor on J1J2/square_144_P_0.52

A group-convolutional state for the spin-1/2 J1-J2 Heisenberg model on the periodic 12 x 12 square lattice at
J2 = 0.52: log psi(x) = GCNN(x) + i pi N_up(A), where A is the sublattice of even x + y. The second term is the
Marshall sign of the unfrustrated model and the network learns the deviation from it. The network is NetKet's
`GCNN` over the full space group (translations and C4v, 1152 elements) in the trivial representation: 4 layers
of 8 feature maps, complex parameters, complex output, 222,368 parameters. For N/2 even the prefactor is
invariant under the space group too, so the state is in the trivial representation.

It was trained with NetKet's `VMC_SR` (stochastic reconfiguration in its sample-space form) on the verifier's
own Hamiltonian (`qrec_verify/hamiltonians.py` at 382be16): 2048 samples per step from 1024 Metropolis chains
with exchange moves on the J1 and J2 bonds, 150 steps starting from our J2 = 0.45 parameters, learning rate 0.01 with cosine decay to 5 %, diagonal shift from 1e-3 to 1e-4. The optimisation starts from the checkpoint of our entry on `J1J2/square_144_P_0.45` (`checkpoints/square_144_P_0.45.msgpack` in the same repository).
The 6-layer model of the same family on the 4 x 4 lattice at J2 = 0.48 passes `op_verify.py ed-gate` with a relative error of 4e-5.
Code and checkpoint: https://github.com/patunz/qmbl-j1j2-square (Apache-2.0), with the training history, our two verifier scores and the
`ed-gate` output under `results/`.

## Measurement

`energy_per_site` and `sigma_per_site` come from NetKet's estimator after training, with the parameters
fixed: 32768 samples from 1024 chains, 4 sweeps of 144 exchange moves discarded per chain, error of the
mean from the chain statistics (split R-hat 1.0143). The raw output is in `log.txt`, together with the
training log and the output of `op_verify.py logpsi-check` (16 configurations, pass).

For reference, two `op_verify.py score` runs on our side (verifier 382be16, seeds 1 and 2, 65,536 samples
each) gave -0.491244(26) and -0.491204(25), combined -0.491223(18), `verified: true`. Both
have status `warn` and `qualified: true`. Gates that did not pass, seed 1: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0146); `tails` (Hill tail index 2.40 (sqrt-n 2.40, 0.1% 3.17)); `modes` (high-log|psi| chains 0.027 at +1.12, weight 0.255). Seed 2: `rhat` (max split R-hat (bulk/folded, e_loc and log|psi|) = 1.0146); `tails` (Hill tail index 2.72 (sqrt-n 2.72, 0.1% 3.60)); `modes` (high-log|psi| chains 0.023 at +1.23, weight 0.275).
The `modes` warning means that a few per cent of the chains sit at a log|psi| about 1.2 above the median, so
the sampler mixes slowly between regions of the state. Every other gate passes.

QMBL lists no variational energy for this instance. The only row is an extrapolated tensor-product-state
value, -0.492 per site. Our energy is above it by 0.16 %: this is a short optimisation and a first
variational entry, not a converged one.

## AI involvement

An AI system (Claude Fable 5.2 in Claude Code) chose the instance, wrote the state and the training script
and ran them. A person approved the compute spending and the submission.
