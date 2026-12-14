# Mathematical Analysis and Proof Steps of the Collatz Conjecture via Modulo 6 Residue Classes, Concentric Ring Decomposition, and State-Transition Automaton

> **Author & Project Owner:** Yunus Emre PEKTAŞ  
> **Topic:** Modulo $6$ concentric ring representation of positive integers, inverse predecessor constraints, layer-parity transition operators, and closed finite-state automaton reduction.

---

## Abstract

This document presents a formal, axiomatic mathematical formulation of the Collatz ($3x+1$) proof architecture. The framework consists of four main stages:

1. **Inverse Collatz Tree and Parity-Divisibility Sieve:** Analyzing the inverse predecessor map $O(m) = (m-1)/3$, we prove that half of the integers satisfying $(m-1) \equiv 0 \pmod 3$ ($m \equiv 1 \pmod 6$) yield an even quotient and fail to produce a valid odd predecessor, whereas $m \equiv 4 \pmod 6$ generates all odd positive integers bijectively.
2. **Modulo 6 Concentric Ring Decomposition of $\mathbb{Z}^+$:** Every positive integer is uniquely placed into a coordinate system $x = 6n + r$ with ring (layer) index $n \in \mathbb{N}_0$ and ray (residue) index $r \in \{1,2,3,4,5,6\}$.
3. **Deterministic Transition Operators for Even and Odd Classes:** Under halving, the even classes ($6n+2, 6n+4, 6n+6$) strictly contract the ring index via $n \mapsto \lfloor n/2 \rfloor$, while all three odd classes ($6n+1, 6n+3, 6n+5$) funnel bijectively under $3x+1$ into a single universal gateway class ($6k+4$).
4. **Closed State Automaton, Transience of Multiples of $3$, and Quotient Graph Convergence:** We prove that $6n+6$ and $6n+3$ form a transient region with zero external in-degree, the dynamics closes onto the core automaton $\{6n+4, 6n+2, 6n+1, 6n+5\}$, and on the modulo $6$ quotient graph ($\mathbb{Z}^+ / \equiv_6$) all flow converges onto the fundamental cycle $1 \to 4 \to 2 \to 1$. In the final section, the reduced first-return operator $\Phi(k)$ on $G_4$ is derived and evaluated with respect to full deterministic convergence on $\mathbb{Z}^+$.

---

## Section 1. Basic Definitions and Structure of the Inverse Collatz Tree

### Definition 1.1 (Collatz Function)
Let $\mathbb{Z}^+ = \{1, 2, 3, \dots\}$ and $\mathbb{N}_0 = \{0, 1, 2, \dots\}$. Over the odd integers $\mathbb{T} = \{2m+1 \mid m \in \mathbb{N}_0\}$ and even integers $\mathbb{C} = \{2m+2 \mid m \in \mathbb{N}_0\}$, the standard Collatz map $C: \mathbb{Z}^+ \to \mathbb{Z}^+$ is defined by:

$$C(x) = \begin{cases} 3x + 1, & x \in \mathbb{T} \quad (\text{Odd}), \\ \dfrac{x}{2}, & x \in \mathbb{C} \quad (\text{Even}). \end{cases}$$

### Definition 1.2 (Inverse Collatz Multi-Valued Map)
For any $m \in \mathbb{Z}^+$, the set of one-step predecessors $C^{-1}(m) = \{x \in \mathbb{Z}^+ \mid C(x) = m\}$ has two candidate components:

1. **Even Predecessor ($E$):** For every $m \in \mathbb{Z}^+$, $E(m) = 2m \in \mathbb{C}$ is always valid since $C(2m) = (2m)/2 = m$.
2. **Odd Predecessor ($O$):** For $O(m) = \dfrac{m - 1}{3}$ to be a valid predecessor, it must be **both an integer and odd**:
   $$O(m) \in \mathbb{T} \iff m - 1 \equiv 0 \pmod 3 \quad \text{and} \quad \frac{m - 1}{3} \equiv 1 \pmod 2.$$

---

### Lemma 1.3 (Odd Predecessor Existence Criterion and $\pmod 6$ Classification)
A positive integer $m \in \mathbb{Z}^+$ has a valid odd predecessor ($O \in \mathbb{T}$) if and only if:
$$m \equiv 4 \pmod 6.$$
In particular:
1. If $m \equiv 1 \pmod 6$, then $(m-1) \equiv 0 \pmod 3$ holds, yet $\dfrac{m-1}{3}$ is an **even** integer; hence it is not a valid Collatz odd predecessor (e.g., $m=13 \nleftarrow 4$).
2. If $m \equiv 2, 3, 5, 0 \pmod 6$, then $3 \nmid (m-1)$, so $\dfrac{m-1}{3} \notin \mathbb{Z}$.
3. The map $O(6k+4) = 2k+1$ between $G_4 = \{6k + 4 \mid k \in \mathbb{N}_0\}$ and $\mathbb{T}$ is a **bijection**.

#### Proof
Every $m \in \mathbb{Z}^+$ lies in one of six disjoint residue classes modulo $6$ ($m = 6k + r$, $k \in \mathbb{N}_0$, $r \in \{1, 2, 3, 4, 5, 6\}$):

- The condition $3 \mid (m - 1)$ means $m \equiv 1 \pmod 3$, which modulo $6$ holds only for $r = 1$ ($m = 6k+1$) and $r = 4$ ($m = 6k+4$).
- **Case A ($m = 6k + 1$):**
  $$\frac{m - 1}{3} = \frac{(6k + 1) - 1}{3} = 2k.$$
  Since $2k$ is always even ($0 \notin \mathbb{Z}^+$ for $k=0$, and $2k \in \mathbb{C}$ for $k \ge 1$), we have $C(2k) = k \neq 6k+1$. For instance, $m = 13$ ($k=2$) gives $(13-1)/3 = 4 \in \mathbb{C}$, with $C(4) = 2 \neq 13$. Hence $m = 6k+1$ has **no odd predecessor**.
- **Case B ($m = 6k + 4$):**
  $$O = \frac{m - 1}{3} = \frac{(6k + 4) - 1}{3} = 2k + 1 \in \mathbb{T}.$$
  $2k + 1$ is always positive and odd, and $C(2k+1) = 3(2k+1) + 1 = 6k + 4 = m$. As $k$ ranges over $\mathbb{N}_0$, $2k+1$ produces every element of $\mathbb{T} = \{1, 3, 5, 7, \dots\}$ exactly once. $\blacksquare$

---

### Corollary 1.4 (Sterility of $3k$ Branches)
For any multiple of $3$, $m = 3s$ ($s \in \mathbb{Z}^+$), no element $m_j = 2^j \cdot 3s$ ($j \in \mathbb{N}_0$) of the infinite doubling chain generated backward from $m$ can produce a new odd branch.

#### Proof
For every $j \in \mathbb{N}_0$, $2^j \cdot 3s \equiv 0 \pmod 3 \implies 2^j \cdot 3s - 1 \equiv 2 \pmod 3 \not\equiv 0 \pmod 3$. By Lemma 1.3, no number in this chain admits an odd predecessor (e.g., $3 \leftarrow 6 \leftarrow 12 \dots (3k)$ and $21 \leftarrow 42 \leftarrow 84 \dots (3k)$ are sterile leaf chains). $\blacksquare$

```mermaid
flowchart RL
    subgraph Spine ["Powers-of-2 Main Spine (×2)"]
        n1["1"] --- n2["2"] --- n4["4"] --- n8["8"] --- n16["16"] --- n32["32"] --- n64["64"] --- n128["128"]
    end
    n4 -->|"O=(4-1)/3"| t1["1 (Fundamental Cycle)"]
    n16 -->|"O=(16-1)/3"| n5["5"]
    n5 --- n10["10"] --- n20["20"] --- n40["40"]
    n10 -->|"O=(10-1)/3"| n3["3"] --- n3k["6 - 12 ... (3k: Sterile)"]
    n40 -->|"O=(40-1)/3"| n13["13"] --- n26["26"] --- n52["52"]
    n13 -.->|"(13-1)/3 = 4 (EVEN - INVALID)"| bad4["4 (Invalid Odd Predecessor)"]
    n64 -->|"O=(64-1)/3"| n21["21"] --- n21k["42 - 84 ... (3k: Sterile)"]
    style bad4 fill:#ffcccc,stroke:#cc0000,color:#990000
```

### Table 1.1: Predecessor Classification for $n = 1 \dots 36$

| $n$ | Class | Predecessor Type | $n$ | Class | Predecessor Type | $n$ | Class | Predecessor Type |
| :-: | :---: | :--------------: | :-: | :---: | :--------------: | :-: | :---: | :--------------: |
| **1** | $6(0)+1$ | `×` ($(1-1)/3=0$ even) | **13** | $6(2)+1$ | `×` ($(13-1)/3=4$ even) | **25** | $6(4)+1$ | `×` ($(25-1)/3=8$ even) |
| **2** | $6(0)+2$ | `E` | **14** | $6(2)+2$ | `E` | **26** | $6(4)+2$ | `E` |
| **3** | $6(0)+3$ | `O` | **15** | $6(2)+3$ | `O` | **27** | $6(4)+3$ | `O` |
| **4** | $6(0)+4$ | **$O = 1$** | **16** | $6(2)+4$ | **$O = 5$** | **28** | $6(4)+4$ | **$O = 9$** |
| **5** | $6(0)+5$ | `O` | **17** | $6(2)+5$ | `O` | **29** | $6(4)+5$ | `O` |
| **6** | $6(0)+6$ | `E` | **18** | $6(2)+6$ | `E` | **30** | $6(4)+6$ | `E` |
| **7** | $6(1)+1$ | `×` ($(7-1)/3=2$ even) | **19** | $6(3)+1$ | `×` ($(19-1)/3=6$ even) | **31** | $6(5)+1$ | `×` ($(31-1)/3=10$ even) |
| **8** | $6(1)+2$ | `E` | **20** | $6(3)+2$ | `E` | **32** | $6(5)+2$ | `E` |
| **9** | $6(1)+3$ | `O` | **21** | $6(3)+3$ | `O` | **33** | $6(5)+3$ | `O` |
| **10** | $6(1)+4$ | **$O = 3$** | **22** | $6(3)+4$ | **$O = 7$** | **34** | $6(5)+4$ | **$O = 11$** |
| **11** | $6(1)+5$ | `O` | **23** | $6(3)+5$ | `O` | **35** | $6(5)+5$ | `O` |
| **12** | $6(1)+6$ | `E` | **24** | $6(3)+6$ | `E` | **36** | $6(5)+6$ | `E` |

---

## Section 2. Modulo 6 Concentric Ring Representation of $\mathbb{Z}^+$

Since the forward Collatz map depends on parity $\pmod 2$ while the inverse odd map depends on divisibility $\pmod 3$, the natural structural modulus is $\operatorname{lcm}(2, 3) = 6$.

### Definition 2.1 (Concentric Ring-Ray Coordinate System)
Every $x \in \mathbb{Z}^+$ is uniquely written in terms of a **ring (layer) index** $n \in \mathbb{N}_0$ and a **ray (residue) index** $r \in \{1, 2, 3, 4, 5, 6\}$ as:

$$x = 6n + r, \qquad n = \left\lfloor \frac{x - 1}{6} \right\rfloor, \qquad r = ((x - 1) \bmod 6) + 1.$$

This partitions $\mathbb{Z}^+$ into six disjoint rays ($G_1, \dots, G_6$):

$$\mathbb{Z}^+ = \bigsqcup_{r=1}^{6} G_r, \qquad G_r = \{6n + r \mid n \in \mathbb{N}_0\}.$$

| Class | Algebraic Form | Parity | First 6 Rings ($n = 0, 1, 2, 3, 4, 5$) |
| :---: | :------------: | :----: | :------------------------------------: |
| $G_1$ | $6n + 1$ | **Odd** | $1,\; 7,\; 13,\; 19,\; 25,\; 31$ |
| $G_2$ | $6n + 2$ | **Even** | $2,\; 8,\; 14,\; 20,\; 26,\; 32$ |
| $G_3$ | $6n + 3$ | **Odd** | $3,\; 9,\; 15,\; 21,\; 27,\; 33$ |
| $G_4$ | $6n + 4$ | **Even** | $4,\; 10,\; 16,\; 22,\; 28,\; 34$ |
| $G_5$ | $6n + 5$ | **Odd** | $5,\; 11,\; 17,\; 23,\; 29,\; 35$ |
| $G_6$ | $6n + 6$ | **Even** | $6,\; 12,\; 18,\; 24,\; 30,\; 36$ |

Geometrically, the $n$-th ring is a concentric circle of radius $R_n = R_0(n+1)$ and $r \in \{1,\dots,6\}$ corresponds to six polar rays at angles $\theta_r = -\frac{\pi}{2} + (r-1)\frac{\pi}{3}$. Moving inward toward the origin corresponds to decreasing the ring index $n$, with the innermost target fixed point $x = 6(0)+1 = 1$ at $n=0, r=1$.

---

## Section 3. Contraction Operators for Even Classes

On the even classes $\mathbb{C} = G_2 \sqcup G_4 \sqcup G_6$, the Collatz map acts via $C(x) = x/2$. The target class depends on the parity of the ring index $n$ ($n = 2k$ or $n = 2k+1$, $k \in \mathbb{N}_0$).

### Theorem 3.1 (Even Class Transition and Ring-Contraction Laws)
For every $n \in \mathbb{N}_0$ with $k = \lfloor n/2 \rfloor \in \mathbb{N}_0$, the one-step Collatz images of the even classes are:

1. **$G_2$ ($6n+2$) Class:**
   $$C(6n + 2) = \frac{6n + 2}{2} = 3n + 1 = \begin{cases} 6k + 1 = 6\left(\dfrac{n}{2}\right) + 1 \in G_1, & n = 2k \text{ (even ring)}, \\[8pt] 6k + 4 = 6\left(\dfrac{n-1}{2}\right) + 4 \in G_4, & n = 2k + 1 \text{ (odd ring)}. \end{cases}$$

2. **$G_4$ ($6n+4$) Class:**
   $$C(6n + 4) = \frac{6n + 4}{2} = 3n + 2 = \begin{cases} 6k + 2 = 6\left(\dfrac{n}{2}\right) + 2 \in G_2, & n = 2k \text{ (even ring)}, \\[8pt] 6k + 5 = 6\left(\dfrac{n-1}{2}\right) + 5 \in G_5, & n = 2k + 1 \text{ (odd ring)}. \end{cases}$$

3. **$G_6$ ($6n+6$) Class:**
   $$C(6n + 6) = \frac{6n + 6}{2} = 3n + 3 = \begin{cases} 6k + 3 = 6\left(\dfrac{n}{2}\right) + 3 \in G_3, & n = 2k \text{ (even ring)}, \\[8pt] 6k + 6 = 6\left(\dfrac{n-1}{2}\right) + 6 \in G_6, & n = 2k + 1 \text{ (odd ring)}. \end{cases}$$

#### Proof
Substituting $n = 2k$ and $n = 2k+1$ directly yields:
- $3(2k) + 1 = 6k + 1$ and $3(2k+1) + 1 = 6k + 4$;
- $3(2k) + 2 = 6k + 2$ and $3(2k+1) + 2 = 6k + 5$;
- $3(2k) + 3 = 6k + 3$ and $3(2k+1) + 3 = 6k + 6$.

Moreover, for every $n \ge 1$, the new ring index satisfies $k = \lfloor n/2 \rfloor < n$ (while for $n=0$, $6(0)+6 \to 6(0)+3$, $6(0)+4 \to 6(0)+2$, $6(0)+2 \to 6(0)+1$ halves the ray index), so every even step strictly contracts inward. $\blacksquare$

---

### Proposition 3.2 (Structure of the Even Subgraph and Disjoint Exit Gates)
From Theorem 3.1, two structural properties follow for internal even transitions and exits to odd classes:

1. **Internal Even Dynamics:**
   - $G_2$ and $G_4$ only exchange trajectories with each other ($G_4(2k) \to G_2(k)$ and $G_2(2k+1) \to G_4(k)$).
   - While remaining even, $G_6$ contracts strictly into itself ($G_6(2k+1) \to G_6(k)$); there are **no transitions in either direction** between $G_2 \cup G_4$ and $G_6$.
2. **Disjoint Exit Gates to Odd Classes:**
   Each even class exits to a unique, dedicated odd class:
   $$G_2 \xrightarrow{n=2k} G_1, \qquad G_4 \xrightarrow{n=2k+1} G_5, \qquad G_6 \xrightarrow{n=2k} G_3.$$
3. **Guaranteed Finite Exit from $G_6$:** No trajectory starting at $x_0 = 6n_0 + 6 \in G_6$ can remain in $G_6$ forever. Writing $n_0 + 1 = 2^r \cdot u$ ($u$ odd, $r = \nu_2(n_0 + 1) \ge 1$), the step $n \mapsto (n-1)/2$ is equivalent to $n + 1 \mapsto (n+1)/2$, so after $r - 1$ steps in $G_6$ it reaches the even ring index $n_{r-1} = u - 1$ and exits on step $r$ to $G_3\big(\frac{u-1}{2}\big)$.

---

## Section 4. Universal $G_4$ Funneling Law for Odd Classes

A central algebraic result is that all three odd residue classes ($G_1, G_3, G_5$) map under $3x+1$ into a **single even class: $G_4$ ($6k+4$)**.

### Theorem 4.1 (Universal $G_4$ Gateway and Modulo 3 Partition)
For every $n \in \mathbb{N}_0$, the images of the three odd classes under $C(x) = 3x + 1$ lie exclusively in $G_4$ and partition the target ring index $k$ modulo $3$:

1. **$G_1$ ($6n+1$) Class:**
   $$C(6n + 1) = 3(6n + 1) + 1 = 18n + 4 = 6(3n) + 4 \in G_4, \qquad k = 3n \in \{0, 3, 6, 9, \dots\}.$$
2. **$G_3$ ($6n+3$) Class:**
   $$C(6n + 3) = 3(6n + 3) + 1 = 18n + 10 = 6(3n + 1) + 4 \in G_4, \qquad k = 3n + 1 \in \{1, 4, 7, 10, \dots\}.$$
3. **$G_5$ ($6n+5$) Class:**
   $$C(6n + 5) = 3(6n + 5) + 1 = 18n + 16 = 6(3n + 2) + 4 \in G_4, \qquad k = 3n + 2 \in \{2, 5, 8, 11, \dots\}.$$

#### Proof
Direct expansion gives $18n + 4 = 6(3n)+4$, $18n + 10 = 6(3n+1)+4$, and $18n + 16 = 6(3n+2)+4$. Since
$$\mathbb{N}_0 = \{3n \mid n \in \mathbb{N}_0\} \;\sqcup\; \{3n+1 \mid n \in \mathbb{N}_0\} \;\sqcup\; \{3n+2 \mid n \in \mathbb{N}_0\},$$
the restriction $C|_{\mathbb{T}}: G_1 \sqcup G_3 \sqcup G_5 \to G_4$ is an **exact bijection**. No odd integer can ever map to $G_2$ or $G_6$. $\blacksquare$

---

## Section 5. Unified Modulo 6 State Automaton and Quotient Graph

Combining Theorems 3.1 and 4.1 collapses the Collatz dynamics over all positive integers into a closed 6-state directed graph (State-Transition Automaton).

```mermaid
flowchart TD
    subgraph Transient ["Transient Region (Multiples of 3)"]
        G6["G6: 6n + 6 (Even)"]
        G3["G3: 6n + 3 (Odd)"]
        G6 -->|"n = 2m+1 (odd)<br/>m = (n-1)/2"| G6
        G6 -->|"n = 2m (even)<br/>m = n/2"| G3
    end

    subgraph Core ["Recurrent Core Automaton"]
        G4["G4: 6k + 4 (CENTRAL JUNCTION)<br/>Incoming k ∈ {3n, 3n+1, 3n+2}"]
        G2["G2: 6n + 2 (Even)"]
        G1["G1: 6n + 1 (Odd)"]
        G5["G5: 6n + 5 (Odd)"]

        G3 -->|"3x+1<br/>k = 3n + 1"| G4
        G4 -->|"k = 2m (even)<br/>m = k/2"| G2
        G4 -->|"k = 2m+1 (odd)<br/>m = (k-1)/2"| G5
        G5 -->|"3x+1<br/>k' = 3m + 2"| G4
        G2 -->|"m = 2j+1 (odd)<br/>j = (m-1)/2"| G4
        G2 -->|"m = 2j (even)<br/>j = m/2"| G1
        G1 -->|"3x+1<br/>k' = 3j"| G4
    end

    style G4 fill:#d0e2f5,stroke:#2b5c8f,stroke-width:2px,color:#000
    style G2 fill:#e8f1fa,stroke:#42719B,color:#000
    style G6 fill:#f2f2f2,stroke:#888888,color:#000
    style G3 fill:#fce8d8,stroke:#AC5B23,color:#000
    style G1 fill:#fce8d8,stroke:#AC5B23,color:#000
    style G5 fill:#fce8d8,stroke:#AC5B23,color:#000
```

### Theorem 5.1 (Permanent Elimination of Multiples of $3$ and $G_4$ Central Hub)
In the Collatz dynamical system, the following structural properties hold unconditionally:

1. **Transience of $G_6 \cup G_3$:** $G_6$ has zero external in-degree ($\text{in-deg}_{\neq G_6}(G_6) = 0$), and $G_3$ receives edges exclusively from $G_6$. Thus every trajectory starting in $G_6 \cup G_3$ enters $G_4$ in finitely many steps ($r + 1 = \nu_2(n_0+1) + 1$ or $1$) and can **never** return to $G_6 \cup G_3$.
2. **$G_4$ Dominator Property:** Every infinite Collatz trajectory must visit $G_4$ ($6k+4$) infinitely often. Removing $G_4$ from the core subgraph $\{G_4, G_2, G_1, G_5\}$ leaves $\{G_2, G_1, G_5\}$ acyclic (only the single edge $G_2 \to G_1$ remains). Hence no Collatz cycle can exist without intersecting $G_4$.

#### Proof
1. By Proposition 3.2(3), every $x_0 \in G_6$ reaches $G_3$ in finite steps, and by Theorem 4.1(2), every $y \in G_3$ enters $G_4$ in one step. Inspecting all target classes in Theorems 3.1 and 4.1 shows that $\{G_1, G_2, G_4, G_5\}$ maps into itself (closed subsystem), so $G_3$ and $G_6$ can never be re-entered.
2. The directed edges on $\{G_1, G_2, G_4, G_5\}$ are $G_4 \to G_2$, $G_4 \to G_5$, $G_5 \to G_4$, $G_2 \to G_4$, $G_2 \to G_1$, and $G_1 \to G_4$. Deleting $G_4$ leaves only $G_2 \to G_1$, which is acyclic; thus every closed cycle must pass through $G_4$. $\blacksquare$

---

### Table 5.1: Complete Parameter and Ring-Index Transition Table

| Source Class | Form | Condition / Parity | Map | Target Class and New Ring Index |
| :----------: | :--: | :----------------: | :-: | :-----------------------------: |
| **$G_1$** | $6n + 1$ | All $n \in \mathbb{N}_0$ | $3x+1$ | $G_4(k)$, $\quad k = 3n$ |
| **$G_3$** | $6n + 3$ | All $n \in \mathbb{N}_0$ | $3x+1$ | $G_4(k)$, $\quad k = 3n + 1$ |
| **$G_5$** | $6n + 5$ | All $n \in \mathbb{N}_0$ | $3x+1$ | $G_4(k)$, $\quad k = 3n + 2$ |
| **$G_4$** | $6n + 4$ | $n = 2k$ (even) | $x/2$ | $G_2(k)$, $\quad k = n/2$ |
| **$G_4$** | $6n + 4$ | $n = 2k+1$ (odd) | $x/2$ | $G_5(k)$, $\quad k = (n-1)/2$ |
| **$G_2$** | $6n + 2$ | $n = 2k$ (even) | $x/2$ | $G_1(k)$, $\quad k = n/2$ |
| **$G_2$** | $6n + 2$ | $n = 2k+1$ (odd) | $x/2$ | $G_4(k)$, $\quad k = (n-1)/2$ |
| **$G_6$** | $6n + 6$ | $n = 2k$ (even) | $x/2$ | $G_3(k)$, $\quad k = n/2$ |
| **$G_6$** | $6n + 6$ | $n = 2k+1$ (odd) | $x/2$ | $G_6(k)$, $\quad k = (n-1)/2$ |

---

### Proposition 5.2 (Fundamental Ring $n = 0$ Projection and Quotient Graph Cycle)
Restricted to the fundamental ring $n = 0$ (the hexagon $\{1, 2, 3, 4, 5, 6\}$), or following the $n = 0$ branches on the modulo $6$ quotient graph:

- $6 \to 3 \to 4$ ($G_6(0) \to G_3(0) \to G_4(1) \equiv 4 \pmod 6$),
- $5 \to 4$ ($G_5(0) \to G_4(2) \equiv 4 \pmod 6$),
- $4 \to 2 \to 1 \to 4$ ($G_4(0) \to G_2(0) \to G_1(0) \to G_4(0)$),

and the **unique** closed orbit remaining inside the fundamental ring $n = 0$ is the trivial Collatz cycle $(4 \to 2 \to 1 \to 4)$.

#### Proof
Along the fundamental cycle $G_4(k) \to G_2(k/2) \to G_1(k/4) \to G_4(3k/4)$, preserving the ring index ($k = 3k/4$) holds if and only if $k = 0$, which corresponds exactly to $x = 6(0)+4 = 4 \to 2 \to 1 \to 4$. $\blacksquare$

---

## Section 6. The $G_4$ First-Return Operator and Full Convergence Assessment

For complete rigor, we distinguish what is **unconditionally proved** by the modulo $6$ framework from the **reduced equivalent condition** remaining for the full conjecture:

### 6.1. Rigorously Proved Results
1. **Complete Structural Reduction:** The Collatz problem over all $\mathbb{Z}^+$ reduces completely to the single residue class **$G_4 = \{6k+4 \mid k \in \mathbb{N}_0\}$**. Every $x \in \mathbb{Z}^+$ reaching $1$ is **mathematically equivalent** to every $k \in \mathbb{N}_0$ reaching $k = 0$ under iterated returns to $G_4$.
2. **Elimination of Multiples of $3$ ($G_3 \cup G_6$):** One-third of all positive integers ($G_3 \cup G_6$) can support no cycles and are absorbed into $G_4$ in finite steps.
3. **Uniqueness of the Fixed-Ring Cycle:** The sole fixed point of the 1-return cycle $G_4 \to G_2 \to G_1 \to G_4$ is $k = 0$ ($4 \to 2 \to 1 \to 4$).

### 6.2. The $G_4$ First-Return Map $\Phi(k)$ and Remaining Open Condition
By Theorem 5.1, every trajectory passes through $G_4(k)$. Composing all intermediate steps between consecutive visits to $G_4$ yields the **First-Return Operator** $\Phi: \mathbb{N}_0 \to \mathbb{N}_0$ on the ring index $k$ (classified modulo $4$):

1. **$k = 4j$ ($k \equiv 0 \pmod 4$):**
   $$G_4(4j) \xrightarrow{/2} G_2(2j) \xrightarrow{/2} G_1(j) \xrightarrow{3x+1} G_4(3j) \implies \Phi(4j) = 3j \quad \left(\text{Factor: } \frac{3}{4} < 1,\text{ contraction}\right).$$
2. **$k = 4j + 2$ ($k \equiv 2 \pmod 4$):**
   $$G_4(4j+2) \xrightarrow{/2} G_2(2j+1) \xrightarrow{/2} G_4(j) \implies \Phi(4j+2) = j \quad \left(\text{Factor: } \approx \frac{1}{4} < 1,\text{ strong contraction}\right).$$
3. **$k = 2m + 1$ ($k \equiv 1, 3 \pmod 4$, odd layers):**
   $$G_4(2m+1) \xrightarrow{/2} G_5(m) \xrightarrow{3x+1} G_4(3m+2) \implies \Phi(2m+1) = 3m + 2 = \frac{3k + 1}{2} \quad \left(\text{Factor: } \approx \frac{3}{2} > 1,\text{ expansion}\right).$$

Thus the entire Collatz conjecture reduces to a single compact dynamical system:

$$\Phi(k) = \begin{cases} \dfrac{3k}{4}, & k \equiv 0 \pmod 4, \\[6pt] \dfrac{k - 2}{4}, & k \equiv 2 \pmod 4, \\[6pt] \dfrac{3k + 1}{2}, & k \equiv 1 \pmod 2. \end{cases}$$

- On the modulo $6$ **quotient graph**, all classes merge at $G_4$ and close onto $G_4 \to G_2 \to G_1 \to G_4$.
- Heuristically, the geometric mean scaling factor across the four residue branches $\pmod 4$ is
  $$\left(\frac{3}{4} \cdot \frac{1}{4} \cdot \frac{3}{2} \cdot \frac{3}{2}\right)^{1/4} = \left(\frac{27}{64}\right)^{1/4} = \frac{3^{3/4}}{2^{3/2}} \approx 0.8059 < 1,$$
  so orbits contract on average toward $k = 0$ ($4 \to 2 \to 1$).
- For an unconditional deterministic proof across all $\mathbb{Z}^+$, it remains to show that arbitrary compositions $\Phi^{(t)}(k)$ of the expansion branch $\frac{3k+1}{2}$ and contraction branches $\frac{3k}{4}, \frac{k-2}{4}$ never satisfy $\Phi^{(t)}(k) = k$ for any $k \ge 1$ and satisfy $\liminf_{t \to \infty} \Phi^{(t)}(k) = 0$.
