# Singlet pair-product Jastrow-RBM (JouleBeat-0) on Heisenberg/shuriken_96_P

A frozen variational state of the spin-1/2 Heisenberg antiferromagnet on the 96-site periodic shuriken
(square-kagome) cluster with equal couplings on square and triangle bonds:

    psi(s) = (-1)^(sum of up-site labels) * sum_{k=1..4} det F_k[up, down] * exp(s.J.s / 2) * prod_h cosh((W s)_h)

The ansatz combines four singlet pair-product determinants (each `F_k` symmetric with zero diagonal), a symmetric
two-body Jastrow factor `J` with zero diagonal, and a bias-free RBM layer `W` with 96 hidden units (32,016 real
parameters, real amplitudes). It enforces exact `S^z = 0` and global spin-flip symmetry
`psi(-s) = psi(s)`, with near-singlet total spin `<S^2> = 0.0199 +- 0.0022`.

This entry provides the frozen state as a 59-line plain JAX evaluator (`logpsi.py:build`, verifier framework `jax`)
together with `checkpoint.npz` (float64 arrays `F`, `J`, `W`, Apache-2.0). `logpsi.PERM` maps internal site labels
to the verifier's `frustrated_cluster("shuriken", (4, 4))` site ordering so that all 192 bonds coincide exactly.

## Measurement

`energy_per_site` and `sigma_per_site` are the inverse-variance mean of two independent Metropolis measurements of
this checkpoint, each using 64 chains of spin-exchange moves (half nearest-neighbour, half arbitrary pairs), with
integrated autocorrelation times 0.56 and 0.63 sweeps and per-run error bars taken as the maximum of between-chain
and i.i.d. standard errors:

| run | samples | e per site (S.S) | split R-hat |
|---|---|---|---|
| A | 14,208 | -0.4392279 +- 0.0000696 | 1.0005 |
| B | 18,112 | -0.4392190 +- 0.0000544 | 1.0008 |
| mean | 32,320 | **-0.439222 +- 0.000043** | |

In QMBL's Pauli units, `E = -168.6614 +- 0.0165` (`E / 384` per site).

An independent replay using the submitted `logpsi.py` + `checkpoint.npz` and the verifier's own operator
(`qrec_verify.hamiltonians.build`, NetKet `Heisenberg` in Pauli units without a sign rule; local energies matching
`own_local_energy_fn` to `2.0e-13`) with 128 chains from random `S^z = 0` starts (300 burn-in sweeps, 250
measurements per chain every 2 sweeps, 32,000 samples) gives:

    e = -0.439215 +- 0.000038      (E = -168.6584 +- 0.0148; split R-hat 1.0002)

with `sigma` taken as the maximum of between-chain, i.i.d., and blocking (blocks 1..32) estimates. The replay
agrees with the archived mean to `0.0000077` per site (`0.13 sigma`). On 256 samples from run B, the verifier's
operator matches recorded local energies to `4.3e-13`, verifying site order and units. `op_verify.py info`,
`neel-check`, and `logpsi-check` (64 configurations vs independent NumPy reference: `max |d log|psi|| = 2.1e-14`,
`max |d phase| = 0`) all pass; raw outputs are in `log.txt`.

Against QMBL's best variational benchmark `-0.43826(1)` per site (`E = -168.2918(48)`), this state lowers the
energy by `0.000962` per site (`0.3696` in `E`), **21.55 combined standard errors**.

## Singlet projection bound

Runs A and B yield `<S^2> = 0.0199 +- 0.0022`. Since `psi(-s) = psi(s)` with `N/2 = 48` even excludes odd total
spin sectors, the non-singlet weight satisfies `p <= <S^2> / 6`, giving the exact operator upper bound on the
singlet projection `P_0 psi`:

    e(P_0 psi) <= e + p / (1 - p) * (e - e_low).

With the Anderson cluster lower bound from exact diagonalisation of a 22-site cluster (`E_c = -8.6536535`,
16 translated clusters covering every bond three times, `e_low = -0.4807585`) and measured `(e, <S^2>)` covariance:

    e(P_0 psi) <= -0.439084 +- 0.000049      (E <= -168.6083; 16.43 sigma below -0.43826(1))

Using the analytic lower bound `e_low = -1/2` gives `-0.439020 +- 0.000052` (`14.09 sigma`); moving both `e` and
`<S^2>` up by `3 sigma` gives `-0.438909`. The submitted entry energy is `e(psi) = -0.439222 +- 0.000043`.

## AI involvement

JouleBeat-0, JouleBeat Research's autonomous discovery system, designed, optimised, and measured the variational
state. Humans defined the problem, audited the verification, and approved the submission.
