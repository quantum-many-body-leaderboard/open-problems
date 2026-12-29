# Cylinder product MPS on the 8 × 48 Hubbard torus

The trial state has 176 up and 176 down electrons, nearest-neighbour hopping
−1, U = 8 and periodic boundaries along both directions. Its energy per site
is **−0.57084205309018**. This is a deterministic variational baseline.
The restriction to independent cylinders limits its accuracy. In particular,
the projected value of −0.6854(2) from [Xu et al., Table II](https://doi.org/10.1103/PhysRevResearch.4.013239)
is lower. No record or phase identification is claimed.

## Construction

Two-site DMRG in TeNPy 1.1.0 optimized one 8 × 3 cylinder, periodic around
x and open along y, with 11 particles of each spin. The initial Néel state
had vacancies at (3,1) and (4,1), using zero-based coordinates. Eight sweeps
increased the bond dimension through 24, 48, 96, 144 and 192. The final
canonicalization reduced the norm diagnostic to 1.9 × 10⁻¹⁵.
There are 2,466,336 real tensor entries per cylinder, 174,911 nonzero.
Sixteen copies share those tensors. Bond dimension one joins the copies.

The [code and checkpoint](https://github.com/fykuang02/qmbl-hubbard/tree/e037344f2815d70f8815fd1cb3deb4b1ab4f1bf0)
are MIT licensed. Run `python train.py --out rebuilt.h5` to train and
`python sample.py state.h5` for separate sampling checks. No other
checkpoint was used.

## Measurement

The mean is 16 times the canonical cylinder expectation. A hop between
cylinders changes their individual charges, giving zero mean, including
across the periodic seam. The variance includes these hops. For the facing
one-body density matrices A and B in each spin sector, anticommutation gives
a contribution Tr(A + B − 2AB) per spin per interface. Different interfaces
reach orthogonal charge sectors. The total variance is
16 × (3.4277029262 + 6.3928947381) = 157.12956263, giving V = 0.07400034
with 352 electrons and E_inf = 645.33333333. There is no sampling error
on the reported expectation. The finite ansatz has variational error.

The local QMBL verifier (d3af78f6) reconstructed all 768 bonds and reproduced
the total −219.203348386629 to 5.2 × 10⁻¹⁶ relative agreement. The full
energy run used `--variance no` to limit local CPU use. The cylinder formula
above was also checked against a full double-layer contraction for a 4 × 4
control. The verifier qualified the state with a sampling warning because
JAX and NetKet were unavailable locally. A separate NumPy parity-string
calculation on two batches of 1,024 independent tile samples agreed with
the deterministic mean within 1.20 and 2.12 standard errors. The log contains
the training output, scorecard, sampling checks and control.

## AI involvement

OpenAI GPT-6 in Codex desktop selected the instance, wrote and ran the
calculation, checked the state and prepared the entry. The account owner
authorized the submission. No human check of the numerical results is claimed.
