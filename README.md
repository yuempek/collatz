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
