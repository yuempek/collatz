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
