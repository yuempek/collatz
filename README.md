# The Collatz Conjecture — Modulo 6 Concentric Ring Decomposition, Closed State Automaton & Lean 4 Formalization

**Author & Project Owner:** Yunus Emre PEKTAŞ

This repository presents a unified **mathematical**, **visual**, and **machine-verified (Lean 4)** analysis of the Collatz ($3x+1$) conjecture through a **modulo $6$ concentric ring-ray coordinate system** and its resulting **closed finite-state automaton**.

---

## Core Mathematical Architecture

Because the forward Collatz map $C(x)$ depends on parity ($\bmod 2$) while the inverse odd predecessor map $(m-1)/3$ depends on divisibility ($\bmod 3$), the natural structural modulus is $\operatorname{lcm}(2, 3) = 6$.

1. **Odd Predecessor Criterion ($m \equiv 4 \pmod 6$):**
   Every integer $m$ with $(m-1) \equiv 0 \pmod 3$ falls into either $6k+1$ or $6k+4$. In $6k+1$, $(m-1)/3 = 2k$ is always even (invalid odd predecessor); only $G_4 = \{6k+4 \mid k \in \mathbb{N}_0\}$ admits valid odd predecessors, forming an exact bijection $O(6k+4) = 2k+1$ with all odd integers $\mathbb{T}$. Moreover, doubling chains $2^j \cdot 3s$ from multiples of $3$ never spawn odd branches.

2. **Concentric Ring-Ray Coordinates ($x = 6n + r$):**
   Every positive integer $x \ge 1$ is uniquely indexed by its ring (layer) $n = \lfloor (x-1)/6 \rfloor \in \mathbb{N}_0$ and ray (residue class) $r \in \{1,\dots,6\}$ ($G_1, \dots, G_6$).

3. **Even Contraction & Disjoint Exit Gates:**
   Under halving ($x/2$), every even class ($G_2, G_4, G_6$) strictly contracts its ring index via $n \mapsto \lfloor n/2 \rfloor$ for $n \ge 1$, while exiting to odd classes through disjoint one-to-one gates:
   $$G_2 \xrightarrow{n=2k} G_1, \qquad G_4 \xrightarrow{n=2k+1} G_5, \qquad G_6 \xrightarrow{n=2k} G_3.$$

4. **Universal Odd Funneling into $G_4$:**
   Under $3x+1$, all three odd classes map exclusively into $G_4$ and partition the target ring index $k$ modulo $3$:
   - $G_1(n) \mapsto G_4(3n)$
   - $G_3(n) \mapsto G_4(3n+1)$
   - $G_5(n) \mapsto G_4(3n+2)$

5. **Transience of Multiples of $3$ and $G_4$ Dominator Property:**
   - $G_6$ has zero external in-degree and $G_3$ is entered only from $G_6$; hence $G_3 \cup G_6$ (one-third of $\mathbb{Z}^+$) is strictly transient and cannot contain any cycle.
   - The core $\{G_1, G_2, G_4, G_5\}$ is closed under $C$, and removing $G_4$ leaves $\{G_1, G_2, G_5\}$ acyclic ($G_2 \to G_1$ only). Every infinite orbit and any cycle must pass through $G_4$ infinitely often.

6. **First-Return Operator $\Phi(k)$ & Equivalence:**
   Composing transitions between consecutive visits to $G_4(k)$ yields:
   $$\Phi(k) = \begin{cases} \dfrac{3k}{4}, & k \equiv 0 \pmod 4, \\[6pt] \dfrac{k-2}{4}, & k \equiv 2 \pmod 4, \\[6pt] \dfrac{3k+1}{2}, & k \equiv 1 \pmod 2, \end{cases}$$
   with geometric mean scaling factor $(27/64)^{1/4} \approx 0.8059 < 1$ across the four residue branches $\pmod 4$. As formalized in `CollatzMod6.lean` (`collatz_iff_phi_reaches_zero`), the full Collatz Conjecture is strictly equivalent to $\forall k \in \mathbb{N}_0,\, \exists s,\, \Phi^{(s)}(k) = 0$.

---

## Status and Related Work

### What this repository does and does not establish

This repository does **not** prove the Collatz conjecture. What it establishes, with machine-checked Lean 4 proofs (`CollatzMod6.lean`, theorem `collatz_iff_phi_reaches_zero`), is an equivalence:

$$\text{Collatz Conjecture} \iff \texttt{PhiReachesZero}, \qquad \texttt{PhiReachesZero} :\equiv \forall k \in \mathbb{N}_0,\ \exists s,\ \Phi^{(s)}(k) = 0 .$$

`PhiReachesZero` is therefore not an easier or weaker statement: it is the Collatz conjecture written in the ring index of the class $G_4$, and proving it is exactly as hard as the original problem. The geometric-mean factor $(27/64)^{1/4} \approx 0.806 < 1$ is a probabilistic heuristic about *typical* orbits; it does not exclude divergent orbits or nontrivial cycles. No statement of the form "every orbit reaches $1$" is claimed anywhere in this repository.

### Known background (not claimed as new)

| Topic | Where it is discussed | Relation to this repository |
| :---- | :-------------------- | :-------------------------- |
| Inverse Collatz tree; an odd predecessor $(m-1)/3$ exists iff $m \equiv 4 \pmod 6$ | e.g. W. Lang, arXiv:1404.2710 | Lemma 1.3 / `odd_predecessor_iff_mod6`. The consequences for multiples of $3$ (`multiples_of_three_sterile`, `no_cycle_in_multiples_of_three`) follow directly from this criterion. |
| Syracuse (accelerated) map as a first-return map of the Collatz map to odd numbers | Terras (1976); Lagarias (1985, 2010); Wirsching (1998) | $\Phi$ is the analogous first-return (induced) map to the class $G_4$. Induced maps on residue classes are a standard construction. |
| Probabilistic contraction heuristics; results for *almost all* starting values | Terras (1976); Everett (1977); Tao (2022) | The $(27/64)^{1/4}$ argument is of the same heuristic type. Tao's theorem (almost all orbits attain almost bounded values) is the strongest known result of this kind and does not settle any individual orbit. |
| Reductions and reformulations via residue classes | Lagarias, *annotated bibliography* (arXiv:math/0309224), which lists several, including a mod $6$ reformulation by S. Anderson (1987) and the fact that verifying all $n \equiv 1 \pmod{16}$ suffices | The reduction to $G_4$ belongs to this family of residue-class reductions. |
| Conjugacy of the $3x+1$ map to the $2$-adic shift | Bernstein–Lagarias (1996) | Unrelated to $\Phi$ here. Note that Bernstein's $\Phi$ is a conjugacy map, a different object that happens to share the letter. |
| Computational verification | Lagarias's bibliography (verification beyond $2\times10^{18}$); later work by Bařina; Angeltveit (arXiv:2602.10466, 2026) | By `reaches_one_implies_phi_zero`, if Collatz is verified for all $x < B$, then $\Phi$ reaches $0$ for every $k$ with $6k+4 < B$. |

### What is specific to this presentation

- The concentric ring–ray coordinates $x = 6n + r$ and the six-state automaton with explicit ring-index transitions (Table 5.1 in the proof documents).
- The first-return operator $\Phi$ written in the $G_4$ index $k$, with its three branches $\tfrac{3k}{4}$, $\tfrac{k-2}{4}$, $\tfrac{3k+1}{2}$.
- A Lean 4 formalization using only the core library (`Init`), including the equivalence `collatz_iff_phi_reaches_zero`.

We have not found the exact formulas for $\Phi$ in the literature, but no systematic literature search (for example in MathSciNet or zbMATH) has been carried out, and no claim of priority is made. Because first-return maps to residue classes are standard, the value of this work lies mainly in the exposition and in the formal verification, not in a new route to the conjecture.

### References

1. R. Terras, *A stopping time problem on the positive integers*, Acta Arith. 30 (1976), 241–252.
2. C. J. Everett, *Iteration of the number-theoretic function $f(2n)=n$, $f(2n+1)=3n+2$*, Adv. Math. 25 (1977), 42–45.
3. J. C. Lagarias, *The $3x+1$ problem and its generalizations*, Amer. Math. Monthly 92 (1985), 3–23.
4. G. J. Wirsching, *The Dynamical System Generated by the $3n+1$ Function*, Lecture Notes in Math. 1681, Springer, 1998.
5. D. J. Bernstein and J. C. Lagarias, *The $3x+1$ conjugacy map*, Canad. J. Math. 48 (1996), 1154–1169.
6. J. C. Lagarias (ed.), *The Ultimate Challenge: The $3x+1$ Problem*, American Mathematical Society, 2010.
7. J. C. Lagarias, *The $3x+1$ problem: an annotated bibliography*, arXiv:math/0309224.
8. S. Anderson, *Struggling with the $3x+1$ problem*, Math. Gazette 71 (1987), 271–274.
9. W. Lang, *On Collatz' words, sequences and trees*, arXiv:1404.2710.
10. T. Tao, *Almost all orbits of the Collatz map attain almost bounded values*, Forum Math. Pi 10 (2022), e12. doi:10.1017/fmp.2022.8.
11. D. Bařina, *Convergence verification of the Collatz problem*, J. Supercomput. 77 (2021), 2681–2688.
12. V. Angeltveit, *An improved algorithm for checking the Collatz conjecture for all $n < 2^N$*, arXiv:2602.10466 (2026).

---

## Supporting Analysis

This section collects results that support the structural soundness of the $G_4$ first-return approach and place it relative to classical theory. **None of it proves the conjecture** (see *Status and Related Work* above). Each item carries a status label:

- **Lean** — machine-checked in `CollatzMod6.lean`.
- **Checked** — verified by `scripts/verify_phi_relations.py`; elementary, but not yet formalised in Lean.
- **Derived** — argued here directly; no literature source was located for this exact $\Phi$.
- **Literature** — taken from the cited references.

### 1. $\Phi$ is a canonical object, not an ad-hoc recoding

| Relation | Status |
| :------- | :----- |
| $\Phi$ is the first-return map of the Collatz map $C$ to $A = \{x \equiv 4 \pmod 6\}$, written in the index $k$ ($x = 6k+4$). | Lean for the return itself (`G4_first_return`: back to $G_4$ after $2$ or $3$ steps; `every_positive_reaches_G4`); Checked for minimality (no earlier visit to $A$), $k < 2\cdot10^5$ |
| The Syracuse map $S$ is an *acceleration* of $\Phi$: $\tfrac{S(2k+1)-1}{2} = \Phi^{\tau(k)}(k)$ with $\tau(k) = \lceil \nu_2(6k+4)/2 \rceil$. Equivalently, $\Phi$ unfolds the long division by $2^{v}$ of the Syracuse step into radix-4 steps. The mean of $\tau$ is $4/3$. | Checked |
| On odd $k$, $\Phi(k) = (3k+1)/2$ coincides with the Terras map $T$. | by definition |
| Collatz Conjecture $\iff$ `PhiReachesZero` | Lean (`collatz_iff_phi_reaches_zero`) |

So the repository's operator is the same dynamics as the classical accelerated maps, read through a different clock. Orbits of $S$ are subsequences of orbits of $\Phi$.

### 2. Symbolic dynamics of $\Phi$

*Derived, with the parts below Checked.* Use the alphabet $\{a, b, c\}$ for the branches $k \equiv 0 \pmod 4$, $k \equiv 2 \pmod 4$, $k$ odd.

- On the $2$-adic integers $\mathbb{Z}_2$, $\Phi$ is a full-branch piecewise-affine map: each branch carries its coset ($4\mathbb{Z}_2$, $2+4\mathbb{Z}_2$, $1+2\mathbb{Z}_2$) bijectively onto $\mathbb{Z}_2$, because $3$ is a $2$-adic unit. Haar measure is invariant ($\tfrac14 + \tfrac14 + \tfrac12 = 1$).
- Cylinders are $2$-adic balls whose diameter tends to $0$, so the branch coding $\mathbb{Z}_2 \to \{a,b,c\}^{\mathbb{N}}$ is a homeomorphism conjugating $\Phi$ to the full one-sided $3$-shift. Haar measure becomes the Bernoulli measure $(\tfrac14, \tfrac14, \tfrac12)$, with entropy $\tfrac32 \ln 2$; the topological entropy is $\ln 3$. This parallels the Bernstein–Lagarias conjugacy of $T$ with the $2$-shift (Literature [5], [13]).
- Cylinder measures equal $2^{-\mathrm{depth}}$ ($a, b$ have depth $2$, $c$ has depth $1$); Checked for all words of length $\le 4$.
- **Dictionary with parity vectors (Checked).** The Collatz parity vector of $x = 6k+4$ parses into blocks $a = \mathrm{EEO}$, $b = \mathrm{EE}$, $c = \mathrm{EO}$. In terms of the Syracuse valuation sequence $(v_1, v_2, \dots)$, the $\Phi$-word is the concatenation of $b^{\lceil v_i/2 \rceil - 1}\,(a \text{ if } v_i \text{ even}, c \text{ if } v_i \text{ odd})$. Since $P(v = j) = 2^{-j}$, the cylinder measures match exactly.
- **Reformulation of the conjecture.** The fixed points $0 \leftrightarrow a^\infty$ and $-1 \leftrightarrow c^\infty$ are the two fixed points of $\Phi$ on $\mathbb{Z}$. The conjecture says: for every $k \in \mathbb{N}_0$, the $\Phi$-word of $k$ is eventually $a^\infty$.

### 3. $\Phi$ is not conjugate to the classical maps

*Checked.* Conjugate maps share fixed points and their preimage counts.

| Map | Fixed point → preimages |
| :-- | :---------------------- |
| $\Phi$ on $\mathbb{Z}$ | $0 \to \{0, 2\}$; $\;-1 \to \{-2, -1\}$ |
| $T$ (Terras) on $\mathbb{Z}$ | $0 \to \{0\}$; $\;-1 \to \{-2, -1\}$ |
| $S$ on odd integers | $1 \to \{1, 5, 21, 85, \dots\}$ (infinitely many) |
| $C$ on $\mathbb{N}$ | no fixed point |

Hence no conjugacy to $T$, $S$ or $C$ exists, and on $\mathbb{Z}_2$ the entropies ($\ln 3$ versus $\ln 2$) also separate $\Phi$ from $T$. The preimage counts of $\Phi$ on $\mathbb{N}_0$ are $1$ if $k' \equiv 1 \pmod 3$ and $2$ otherwise. In $\mathbb{Z}_2$ every point has exactly three preimages, one per symbol; the mod $3$ divisibility test is the whole arithmetic content of which words are realised by non-negative integers.

### 4. Consistency with the classical heuristics

*Checked / Literature.* The geometric-mean factor of the proof documents is an exact Birkhoff average:

$$\left(\tfrac{27}{64}\right)^{1/4} = \left(\tfrac34\right)^{3/4} = \exp\!\Big(\tfrac14\ln\tfrac34 + \tfrac14\ln\tfrac14 + \tfrac12\ln\tfrac32\Big) \approx 0.8059,$$

i.e. the Haar-average of $\ln|\Phi'|$. It equals the classical Syracuse drift $\ln\tfrac34$ per Syracuse step divided by the mean of $4/3$ $\Phi$-steps per Syracuse step. Numerically, over random $400$-bit starts the mean log-multiplier is $-0.2164$ per step versus the predicted $-0.2158$. This places the repository's heuristic inside the Terras–Everett–Lagarias framework and the rigorous "almost all" results of Tao (Literature [1], [2], [10]); it adds no new evidence for individual orbits.

### 5. Computational and formal evidence

- `PhiReachesZero` holds for every $k < 2\cdot10^6$ (maximum $265$ steps; Checked). Beyond this, any published Collatz verification bound $B$ transfers to every $k$ with $6k+4 < B$ via `reaches_one_implies_phi_zero` (Lean).
- `CollatzMod6.lean` and `en/CollatzMod6.lean` compile without errors or `sorry` under Lean `4.36.0`. `#print axioms` reports only `propext`, `Classical.choice` and `Quot.sound` for `collatz_iff_phi_reaches_zero`, and only `propext` and `Quot.sound` for `every_positive_reaches_G4`.

### 6. Limits of these results

- **Haar-typical reasoning does not see the integers.** $\mathbb{N}_0$ is countable, hence a Haar-null subset of $\mathbb{Z}_2$; the Bernoulli frequencies $(\tfrac14, \tfrac14, \tfrac12)$ describe generic $2$-adic starting points, not orbits of integers.
- **No finite-memory Lyapunov function.** *Derived, Checked.* For $k = 2^N t - 1$ ($t$ odd), $\Phi$ follows branch $c$ exactly $N$ times and $\Phi^N(k) = 3^N t - 1$, an increase by the factor $\approx (3/2)^N$. Therefore no $L(k) = \log(k+1) + g(k \bmod 2^m)$ with bounded $g$ (nor any bounded continuous $g$ on $\mathbb{Z}_2$) can decrease at every step, even though the Haar-average of $\ln|\Phi'|$ is negative. Adding the number of trailing ones of $k$ repairs the $c$-runs but fails right after them (e.g. $k = 4 \to 3$), with violation rates of $14\%$ to $25\%$ for $k < 10^6$. A strictly decreasing $L$ exists if and only if the conjecture holds (take the number of steps to reach $0$); an explicit one of finite description would need unbounded $2$-adic memory. An independent, non-peer-reviewed preprint reports the same fixed-depth obstruction for the shortcut map (Literature [16]).
- Items marked **Checked** are numerical or finitary verifications of elementary identities, not machine-checked proofs.

### Reproducing the checks

```bash
python3 scripts/verify_phi_relations.py          # about 20 seconds
lean CollatzMod6.lean && lean en/CollatzMod6.lean
```

### Additional references

13. O. Rozier, *Parity sequences of the $3x+1$ map on the $2$-adic integers and Euclidean embedding*, arXiv:1805.00133.
14. M. C. Siegel, *Fourier analysis of the parity-vector parameterization of the generalized Collatz $px+1$ maps*, arXiv:2002.12762 (2020).
15. T. Carletti and D. Fanelli, *Quantifying the degree of average contraction of Collatz orbits*, Boll. Unione Mat. Ital. 11 (2018), 445–468.
16. *Algebraic Obstructions to Residue-Only Lyapunov Certificates for the Shortcut Collatz Map*, Zenodo preprint, June 2026, https://zenodo.org/records/20549933 (not peer-reviewed).

---

## Repository Structure

### Interactive Web Presentation (Single-File, Offline)
- `collatz_sunum.html` — Self-contained 12-scene **Liquid Glass UI** web presentation with inline CSS & Canvas/JS engine (60 FPS), **English (default) / Turkish (`EN | TR`)** instant language switching, **Twilight Dark / Frosted Light** themes, live state-automaton token tracer, and an interactive concentric ring trajectory explorer. Open directly in any modern browser.

### English Documentation & Formalization (`en/`)
| File | Description |
| :--- | :---------- |
| `en/CollatzMod6.lean` | Pure Lean 4 core formalization (zero `sorry`s, no Mathlib dependency) |
| `en/collatz_mathematical_proof.tex` | Formal LaTeX proof paper (with TikZ state-automaton diagram) |
| `en/collatz_mathematical_proof.pdf` | Compiled 4-page PDF proof paper |
| `en/collatz_mathematical_proof.md` | Formal Markdown proof document with Mermaid diagrams |
| `en/collatz_3b1b_script.md` | Popular-math / 3Blue1Brown-style step-by-step visual narration script |

### Turkish Documentation & Original Source Artifacts
| File | Description |
| :--- | :---------- |
| `CollatzMod6.lean` | Pure Lean 4 core formalization with Turkish documentation |
| `collatz_matematiksel_kanit.tex` | Formal LaTeX proof paper (Turkish) |
| `collatz_matematiksel_kanit.pdf` | Compiled 4-page PDF proof paper (Turkish) |
| `collatz_matematiksel_kanit.md` | Formal Markdown proof document (Turkish) |
| `collatz_3b1b_anlatim_dokumani.md` | Popular-math / 3Blue1Brown-style narration script (Turkish) |
| `6LegStart.p5js` | Original `p5.js` concentric ring visualization prototype |
| `collatz.pptx` | Original presentation deck |

### Verification Script
| File | Description |
| :--- | :---------- |
| `scripts/verify_phi_relations.py` | Pure-Python checks of the relations in *Supporting Analysis* (first-return map, Syracuse acceleration, symbolic coding, preimage counts, cylinder measures, Lyapunov exponent, $c$-run obstruction, termination for $k < 2\cdot10^6$) |

---

## Lean 4 Verification

Both `CollatzMod6.lean` and `en/CollatzMod6.lean` use **only Lean 4 core (`Init`)** with zero external dependencies and zero `sorry`s, and compile cleanly under **Lean `4.36.0`**:

```bash
lean CollatzMod6.lean
lean en/CollatzMod6.lean
```

Key machine-verified theorems in `namespace CollatzMod6`:
- `odd_predecessor_iff_mod6` (`HasOddPredecessor m ↔ m % 6 = 4`)
- `multiples_of_three_sterile` (`¬ HasOddPredecessor (2 ^ j * (3 * s))`)
- `ring_ray_decomposition` & `ring_ray_unique`
- `even_ring_strict_contraction` (`ringOf (collatz (valOf r n)) < n`)
- `odd_G4_surjective` & `odd_G4_injective`
- `core_closed`, `G6_exits_to_G4`, `no_cycle_in_multiples_of_three`, `every_positive_reaches_G4`
- `fundamental_cycle_unique` (`iter collatz 3 (valOf .G4 (4 * k)) = valOf .G4 (4 * k) ↔ k = 0`)
- `collatz_iff_phi_reaches_zero` (`CollatzConjecture ↔ PhiReachesZero`)

---

## Recompiling LaTeX PDFs

```bash
pdflatex collatz_matematiksel_kanit.tex
cd en && pdflatex collatz_mathematical_proof.tex
```
