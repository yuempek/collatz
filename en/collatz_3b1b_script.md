# The Hidden Hexagon Inside Chaos: Understanding the Collatz Conjecture via Modulo 6 Rings

> **Author & Project Owner:** Yunus Emre PEKTAŞ  
> **Format:** Popular Mathematics Video Script & Exposition Document (3Blue1Brown / Visual Intuition Style)  
> **Target Audience:** Anyone comfortable with basic arithmetic (addition, multiplication, division, even/odd)  
> **Estimated Runtime:** ~18 Minutes · 9 Chapters  
> **Core Philosophy:** Advancing step by step from elementary arithmetic to a closed state-transition automaton and the first-return operator $\Phi(k)$, without skipping a single intermediate step.

### Chapter Outline

| Time | Chapter | Core Intuition / Takeaway |
| :--: | :------ | :------------------------ |
| `00:00` | 1. A Puzzle Built on Grade-School Arithmetic | The $3x+1$ and $x/2$ rules, orbits of $7$ and $27$ |
| `02:00` | 2. Rewinding the Film: The Inverse Tree | Sterile $3k$ chains and the $13 \nleftarrow 4$ fake-predecessor trap |
| `04:30` | 3. Why 6? When Two Rhythms Collide | Combining mod $2$ and mod $3$ rhythms $\to$ only $6n+4$ |
| `06:45` | 4. Bending the Number Line: 6 Concentric Rays | Ring-ray coordinates $(n, r)$ |
| `08:30` | 5. Dance of the Even Rays | Halving the ring index and disjoint exit gates |
| `11:00` | 6. The Great Funnel of Odd Rays | All three odd rays zipping bijectively into $G_4$ |
| `12:45` | 7. The Great Elimination | One-third of all integers ($G_6$ and $G_3$) permanently drained |
| `14:15` | 8. From Infinity to a 4-Node Machine | The closed automaton, full tour of $x_0 = 12$, and uniqueness of $k=0$ |
| `16:00` | 9. Reducing Everything to One Function: $\Phi(k)$ | Geometric mean ($0.806 < 1$), what is proved & what remains open |

---

## Chapter 1: A Puzzle Built on Grade-School Arithmetic

**[VISUAL / ANIMATION]**  
*A calm, deep twilight-navy backdrop. A single number glows at the center: **7**. Beneath it, two simple rules appear:*
- *If **odd**: multiply by $3$, add $1$.*
- *If **even**: divide by $2$.*

Pick any positive whole number in your head. As large or as small as you like. Now play this simple game:

- If your number is **even**, divide it by $2$.
- If your number is **odd**, multiply it by $3$ and add $1$.

Take the result and apply the same rule again. And again. And again…

Let's walk through **7** together—without skipping a single step:
1. $7$ is odd $\rightarrow 3 \times 7 + 1 = \mathbf{22}$
2. $22$ is even $\rightarrow 22 / 2 = \mathbf{11}$
3. $11$ is odd $\rightarrow 3 \times 11 + 1 = \mathbf{34}$
4. $34$ is even $\rightarrow 34 / 2 = \mathbf{17}$
5. $17$ is odd $\rightarrow 3 \times 17 + 1 = \mathbf{52}$
6. $52$ is even $\rightarrow 52 / 2 = \mathbf{26}$
7. $26$ is even $\rightarrow 26 / 2 = \mathbf{13}$
8. $13$ is odd $\rightarrow 3 \times 13 + 1 = \mathbf{40}$
9. $40$ is even $\rightarrow 40 / 2 = \mathbf{20}$
10. $20$ is even $\rightarrow 20 / 2 = \mathbf{10}$
11. $10$ is even $\rightarrow 10 / 2 = \mathbf{5}$
12. $5$ is odd $\rightarrow 3 \times 5 + 1 = \mathbf{16}$
13. $16$ is even $\rightarrow 16 / 2 = \mathbf{8}$
14. $8$ is even $\rightarrow 8 / 2 = \mathbf{4}$
15. $4$ is even $\rightarrow 4 / 2 = \mathbf{2}$
16. $2$ is even $\rightarrow 2 / 2 = \mathbf{1}$

And what happens once you hit $1$? $1$ is odd: $3 \times 1 + 1 = 4$, then $4 \to 2 \to 1 \to 4 \to 2 \to 1\dots$ The number settles into this tiny three-step loop forever.

**[VISUAL / ANIMATION]**  
*The trajectory of $7$ rises and falls like a mountain range: upward leaps in warm coral, downward drops in soft emerald. After peaking at $52$, it cascades down $40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$, where the $4 \to 2 \to 1$ triangle pulses in warm amber.*

That is the entire **Collatz Conjecture**:  
> *No matter which positive integer we start with, does this journey always reach $1$?*

Computers have tested quintillions of numbers; every single one has fallen to $1$. Even the innocent-looking **27** bounces wildly for **111 steps**, climbing all the way to **9232**, before finally surrendering to $1$. Yet in mathematics, "it worked a quintillion times" is not a proof. Could there be some number out there that grows forever, or another hidden loop besides $4 \to 2 \to 1$?

At first glance, these paths look like pure, unpredictable chaos. But in this project we ask:  
**What if beneath this chaos lies a crisp geometric machine—one that only reveals itself when we bend the number line the right way?**

---

## Chapter 2: Rewinding the Film — The Inverse Collatz Tree

One of the best ways to solve a maze is to walk backward from the exit. Let's start at $1$ and ask:  
*"Given a number $m$, which numbers could have landed on $m$ one step earlier?"*

Going forward, we did two things: halve even numbers, or triple odd numbers and add $1$. So **going backward**, we invert both operations:

1. **Even predecessor (always possible):** Any number $m$ can be reached from its double ($2m$) via halving. For example, $1 \leftarrow 2 \leftarrow 4 \leftarrow 8 \leftarrow 16 \leftarrow 32 \leftarrow 64 \leftarrow 128\dots$ This forms an infinite main spine:
   $$1 \leftarrow 2 \leftarrow 4 \leftarrow 8 \leftarrow 16 \leftarrow 32 \leftarrow 64 \leftarrow 128 \dots$$
2. **Odd predecessor (conditional):** To reach $m$ via $3O + 1 = m$, we subtract $1$ and divide by $3$:
   $$O = \frac{m - 1}{3}$$
   which is valid **if and only if** the result is both **a whole number** and **odd**!

**[VISUAL / ANIMATION]**  
*The powers-of-2 spine $1 \leftarrow 2 \leftarrow 4 \leftarrow 8 \leftarrow 16 \leftarrow 32 \leftarrow 64 \leftarrow 128$ extends horizontally across the screen, while odd predecessors sprout upward and downward as new branches.*

Let's test this rule along the main spine:
- $m = 4 \implies (4-1)/3 = \mathbf{1}$ (Odd! That's the $1 \to 4$ loop.)
- $m = 8 \implies (8-1)/3 = 7/3$ (Not an integer; no branch.)
- $m = 16 \implies (16-1)/3 = \mathbf{5}$ (Odd! $5$ starts a new branch: $5 \leftarrow 10 \leftarrow 20 \leftarrow 40 \dots$)
- $m = 10 \implies (10-1)/3 = \mathbf{3}$ (Odd! $3 \leftarrow 6 \leftarrow 12 \leftarrow 24 \dots$)
- $m = 40 \implies (40-1)/3 = \mathbf{13}$ (Odd! $13 \leftarrow 26 \leftarrow 52 \dots$)
- $m = 64 \implies (64-1)/3 = \mathbf{21}$ (Odd! $21 \leftarrow 42 \leftarrow 84 \dots$)

Right here, walking backward reveals **two surprising obstacles**:

### Obstacle 1: "Sterile $3k$ Chains"
Look at $3 \leftarrow 6 \leftarrow 12 \leftarrow 24\dots$ or $21 \leftarrow 42 \leftarrow 84\dots$ Every number on these branches is a **multiple of $3$**.  
If you subtract $1$ from a multiple of $3$ ($3k - 1$), the result is never divisible by $3$ (it always leaves remainder $2$).  
So these branches grow forever by doubling, yet **never spawn a single new odd branch**. They are sterile leaf chains.

### Obstacle 2: "The Fake Predecessor Trap" ($m = 13$)
**[VISUAL / ANIMATION]**  
*The camera zooms in on $40 \to 13$. A dashed red arrow points upward from $13$: $(13 - 1) / 3 = 4$. Suddenly the box for $4$ flashes red and gets crossed out.*

Check $m = 13$: $13 - 1 = 12$, and $12 / 3 = \mathbf{4}$. A whole number! Does that mean $4$ goes to $13$?  
**NO!** Because $4$ is **even**. Under Collatz rules, even numbers are halved—$4$ goes to $4/2 = 2$, never to $13$!

That tiny red cross-mark hands us the hidden key to the entire problem.

---

## Chapter 3: Why 6? — When Two Rhythms Collide

Let's summarize what we just discovered. For a number $m$ to have a valid odd predecessor, it must synchronize **two rhythms** at once:
1. $m - 1$ must be **divisible by $3$** (a rhythm of $3$).
2. The quotient $(m-1)/3$ must be **odd** (a rhythm of $2$).

When a $2$-beat rhythm and a $3$-beat rhythm run together, what is their smallest shared cycle?  
$2 \times 3 = \mathbf{6}$!

Let's arrange the integers $1$ through $36$ into rows of $6$ (six columns). Each column represents integers sharing the same remainder modulo $6$ ($n = 0, 1, 2, \dots$):
- **Column 1 ($6n+1$):** $1, 7, 13, 19, 25, 31, \dots$ (Odd)
- **Column 2 ($6n+2$):** $2, 8, 14, 20, 26, 32, \dots$ (Even)
- **Column 3 ($6n+3$):** $3, 9, 15, 21, 27, 33, \dots$ (Odd)
- **Column 4 ($6n+4$):** $4, 10, 16, 22, 28, 34, \dots$ (Even)
- **Column 5 ($6n+5$):** $5, 11, 17, 23, 29, 35, \dots$ (Odd)
- **Column 6 ($6n+6$):** $6, 12, 18, 24, 30, 36, \dots$ (Even)

**[VISUAL / ANIMATION]**  
*The integers $1$–$36$ appear in a sleek 6-column glass table. First, the mod-$3$ filter activates: only Column 1 ($6n+1$) and Column 4 ($6n+4$) stay bright while the other four dim. Next, every entry in Column 1 is struck out with a red `×`, while Column 4 glows in warm amber.*

Let's compute $(m - 1) / 3$ in each column:
- In Columns 2, 3, 5, and 6, $(m-1)$ is **never** divisible by $3$.
- In Column 1 ($m = 6n+1$):
  $$\frac{(6n+1) - 1}{3} = \frac{6n}{3} = \mathbf{2n}$$
  The result is **always even!** ($1 \to 0$, $7 \to 2$, $13 \to 4$, $19 \to 6\dots$). Not a single number in this column has an odd predecessor!
- In Column 4 ($m = 6n+4$):
  $$\frac{(6n+4) - 1}{3} = \frac{6n+3}{3} = \mathbf{2n + 1}$$
  The result is **always odd!** Setting $n = 0, 1, 2, 3, \dots$ gives:
  - $4 \leftarrow \mathbf{1}$
  - $10 \leftarrow \mathbf{3}$
  - $16 \leftarrow \mathbf{5}$
  - $22 \leftarrow \mathbf{7}$
  - $28 \leftarrow \mathbf{9}$
  - $34 \leftarrow \mathbf{11}$

Pause for a second and admire that:  
**Every odd number in the universe**, when fed into $3x+1$, lands **without exception in a single column—$6n+4$!** And it fills that column one-to-one with zero gaps and zero collisions.

---

## Chapter 4: Bending the Number Line — 6 Concentric Rays

Now that every number has a modulo-$6$ address, let's stop staring at a flat line and wrap the number line around a center with period $6$!

**[VISUAL / ANIMATION]**  
*The flat table smoothly curls into concentric hexagonal rings radiating from the center. The innermost ring ($n=0$) holds $\{1, 2, 3, 4, 5, 6\}$ clockwise. Ring $1$ holds $\{7, 8, 9, 10, 11, 12\}$, Ring $2$ holds $\{13, 14, 15, 16, 17, 18\}$… Six colored rays extend outward from the origin.*

In this geometry, every positive integer has exactly two coordinates:
1. **Its Ray (Residue Class):** $G_1, G_2, G_3, G_4, G_5, G_6$ (corresponding to $6n+1$ through $6n+6$).
2. **Its Ring (Layer) Index:** $n = 0, 1, 2, 3, \dots$ (how many rings outward from the center).

For instance, $16 = 6(2) + 4$ sits on **ray $G_4$** in **ring $n = 2$**.  
Notice what just happened: **The Collatz Conjecture is now a geometric question.** Reaching $1$ means shrinking the ring index $n$ down to the innermost ring $n = 0$ at vertex $1$!

Let's trace how Collatz arrows flow out of all six rays, one by one, without skipping a single case.

---

## Chapter 5: Dance of the Even Rays — Halving the Ring Index

Three of the six rays consist of **even** numbers: $G_2$ ($6n+2$), $G_4$ ($6n+4$), and $G_6$ ($6n+6$).  
The rule for even numbers is simple: **divide by $2$ ($x/2$)**.

Here is the surprise: **the destination ray depends on whether the ring index $n$ itself is even or odd!**

Let's compute all three even rays:

### 1. Ray $G_2$ ($6n + 2$):
$$\frac{6n + 2}{2} = 3n + 1$$
- If $n$ is **even** ($n = 2k$): $3(2k) + 1 = \mathbf{6k + 1}$ $\longrightarrow$ jumps to **ray $G_1$**!  
  *(Examples: $2 \to 1$, $14 \to 7$, $26 \to 13$.)*
- If $n$ is **odd** ($n = 2k+1$): $3(2k+1) + 1 = \mathbf{6k + 4}$ $\longrightarrow$ jumps to **ray $G_4$**!  
  *(Examples: $8 \to 4$, $20 \to 10$, $32 \to 16$.)*

### 2. Ray $G_4$ ($6n + 4$):
$$\frac{6n + 4}{2} = 3n + 2$$
- If $n$ is **even** ($n = 2k$): $3(2k) + 2 = \mathbf{6k + 2}$ $\longrightarrow$ jumps to **ray $G_2$**!  
  *(Examples: $4 \to 2$, $16 \to 8$, $28 \to 14$.)*
- If $n$ is **odd** ($n = 2k+1$): $3(2k+1) + 2 = \mathbf{6k + 5}$ $\longrightarrow$ jumps to **ray $G_5$**!  
  *(Examples: $10 \to 5$, $22 \to 11$, $34 \to 17$.)*

### 3. Ray $G_6$ ($6n + 6$):
$$\frac{6n + 6}{2} = 3n + 3$$
- If $n$ is **even** ($n = 2k$): $3(2k) + 3 = \mathbf{6k + 3}$ $\longrightarrow$ jumps to **ray $G_3$**!  
  *(Examples: $6 \to 3$, $18 \to 9$, $30 \to 15$.)*
- If $n$ is **odd** ($n = 2k+1$): $3(2k+1) + 3 = \mathbf{6k + 6}$ $\longrightarrow$ **stays on ray $G_6$ and moves inward!**  
  *(Examples: $12 \to 6$, $24 \to 12$.)*

**[VISUAL / ANIMATION]**  
*Green arcs draw $G_2$ transitions, amber arcs draw $G_4$ transitions, and teal arcs draw $G_6$ transitions—each curving gracefully from outer rings to inner rings.*

Three remarkable patterns emerge:
1. **Strict Contraction:** If $n$ is even it becomes $n/2$; if $n$ is odd it becomes $(n-1)/2$—always the **floored half** $\lfloor n/2 \rfloor$. Every even step pulls inward toward the center.
2. **Disjoint Exit Gates:** Each even ray exits to **exactly one** dedicated odd ray:
   $$G_2 \longrightarrow G_1, \qquad G_4 \longrightarrow G_5, \qquad G_6 \longrightarrow G_3.$$
3. **Guaranteed Exit from $G_6$ (Concrete Walkthrough):** $G_6$ never interacts with $G_2$ or $G_4$. Watch **$24$**:
   - $24 = 6(\mathbf{3}) + 6$ ($n = 3$ odd $\implies$ stays in $G_6$) $\longrightarrow 12$
   - $12 = 6(\mathbf{1}) + 6$ ($n = 1$ odd $\implies$ stays in $G_6$) $\longrightarrow 6$
   - $6 = 6(\mathbf{0}) + 6$ ($n = 0$ **even!** $\implies$ exit gate opens!) $\longrightarrow \mathbf{3}$ (ray $G_3$!)
   
   Because $n$ shrinks ($3 \to 1 \to 0$), no number can stay in $G_6$ forever—it must hit an even $n$ and exit to $G_3$!

---

## Chapter 6: The Great Funnel of Odd Rays — All Roads Lead to $G_4$

Now look at the other three rays—the **odd** integers ($G_1, G_3, G_5$)—under **$3x + 1$**:

1. **Ray $G_1$ ($6n + 1$):**
   $$3(6n + 1) + 1 = 18n + 4 = 6(\mathbf{3n}) + 4 \quad \text{(ray $G_4$)}$$
   *(Examples: $1 \to 4$, $7 \to 22$, $13 \to 40$. Target ring index $k = 3n$: $0, 3, 6, 9\dots$)*

2. **Ray $G_3$ ($6n + 3$):**
   $$3(6n + 3) + 1 = 18n + 10 = 6(\mathbf{3n + 1}) + 4 \quad \text{(ray $G_4$)}$$
   *(Examples: $3 \to 10$, $9 \to 28$, $15 \to 46$. Target ring index $k = 3n+1$: $1, 4, 7, 10\dots$)*

3. **Ray $G_5$ ($6n + 5$):**
   $$3(6n + 5) + 1 = 18n + 16 = 6(\mathbf{3n + 2}) + 4 \quad \text{(ray $G_4$)}$$
   *(Examples: $5 \to 16$, $11 \to 34$, $17 \to 52$. Target ring index $k = 3n+2$: $2, 5, 8, 11\dots$)*

**[VISUAL / ANIMATION]**  
*The camera zooms out to 9 rings. Glowing arcs from coral ($G_1$), sky blue ($G_3$), and lavender ($G_5$) pour like a giant funnel into a single ray at the bottom—$G_4$ ($6k+4$). The boxes along $G_4$ light up in a repeating coral, blue, lavender zipper pattern with zero gaps.*

This is the forward symmetry of what we saw backward in Chapter 3:  
All three odd rays empty into **one ray ($G_4$)**, interlocking like a perfect zipper across $k \bmod 3$ ($3n,\; 3n+1,\; 3n+2$)!

---

## Chapter 7: The Great Elimination — One-Third of All Numbers Vanish Permanently

Step back and look at all 6 rays together. We now have every transition arrow in the system. Ask one simple question:

> *"Which rays receive zero incoming arrows from outside?"*

Check every rule we derived:
- **$G_6$ ($6n+6$):** Even arrows land on $G_1, G_2, G_3, G_4, G_5$, or back inside $G_6$. Odd arrows all land on $G_4$. **Zero arrows ever enter $G_6$ from outside!**
- **$G_3$ ($6n+3$):** Only $G_6$ can ever send an arrow into $G_3$.

**[VISUAL / ANIMATION]**  
*Light pulses in $G_6$ slide inward to $G_3$, then leap into $G_4$. Behind them, $G_6$ and $G_3$ dim and receive a dashed outline: **"Transient Region — One-Way Exit."** Only four bright rays remain: $G_4, G_2, G_1, G_5$.*

This proves something extraordinary:  
Start with any multiple of $3$ ($G_6$ or $G_3$). In finitely many steps you cross the one-way bridge $G_6 \to G_3 \to G_4$, and **you can never return to a multiple of $3$ for the rest of eternity!**

Thus, across **one-third** of all positive integers ($G_6$ and $G_3$):
- No Collatz cycle can ever exist.
- Every infinite orbit leaves this region permanently.

---

## Chapter 8: From Infinity to a 4-Node Machine — The State Automaton

Now we can see what infinitely many integers do on a single **4-node core map (State-Transition Automaton)**.

**[VISUAL / ANIMATION]**  
*The concentric rings fold smoothly into 6 translucent glass state cards. At top-center sits the large amber hub **"CENTRAL JUNCTION: $G_4$ ($6n+4$)"**, surrounded by $G_2$, $G_1$, $G_5$, with the transient entry $G_6 \to G_3$ below. A glowing token launches from $x_0 = 12$ and hops from card to card.*

Let's drop **$x_0 = 12$** into this machine—this single integer visits **all 6 classes**:
1. $12$ ($G_6$, $n=1$ odd) $\xrightarrow{/2}$ $6$ ($G_6$, $n=0$ even)
2. $6$ ($G_6$) $\xrightarrow{/2}$ $3$ ($G_3$, $n=0$)
3. $3$ ($G_3$) $\xrightarrow{3x+1}$ $\mathbf{10}$ (**$G_4$ Central Junction!** $G_6$ and $G_3$ are left behind forever!)
4. $10$ ($G_4$, $n=1$ odd) $\xrightarrow{/2}$ $5$ ($G_5$, $n=0$)
5. $5$ ($G_5$) $\xrightarrow{3x+1}$ $\mathbf{16}$ (**$G_4$**, $n=2$ even)
6. $16$ ($G_4$) $\xrightarrow{/2}$ $8$ ($G_2$, $n=1$ odd)
7. $8$ ($G_2$) $\xrightarrow{/2}$ $\mathbf{4}$ (**$G_4$**, $n=0$ even)
8. $4$ ($G_4$) $\xrightarrow{/2}$ $2$ ($G_2$, $n=0$ even)
9. $2$ ($G_2$) $\xrightarrow{/2}$ $1$ ($G_1$, $n=0$)
10. $1$ ($G_1$) $\xrightarrow{3x+1}$ $\mathbf{4}$ (**$G_4$** $\to 2 \to 1 \to 4$ loop!)

Now imagine covering $G_4$ with your thumb. What is left? Only the single one-way arrow $G_2 \to G_1$! Zero loops remain.  
That proves:  
> **Every possible Collatz cycle and every infinite orbit must pass through $G_4$ ($6k+4$) infinitely often.**

### The Quotient Graph and Innermost Ring ($n = 0$)
If we ignore the ring index and collapse the 6 rays into 6 vertices (the **quotient graph**), inside the innermost hexagon $\{1, 2, 3, 4, 5, 6\}$ both $6 \to 3 \to 4$ and $5 \to 4$ merge at $4$.  
Along the fundamental loop $G_4 \to G_2 \to G_1 \to G_4$, the ring index $k$ is halved twice and tripled once:
$$k \;\xrightarrow{/2}\; \frac{k}{2} \;\xrightarrow{/2}\; \frac{k}{4} \;\xrightarrow{\times 3}\; \frac{3k}{4}.$$
Staying on the same ring requires $\dfrac{3k}{4} = k$, whose unique solution is **$k = 0$**—the trivial cycle **$4 \to 2 \to 1 \to 4$**.

---

## Chapter 9: Reducing Everything to One Function — $\Phi(k)$ and Honest Closure

Since every orbit must return to **$G_4(k)$**, we can package the intermediate stops ($G_2, G_1, G_5$) and ask:  
*"If a number leaves $G_4$ at ring $k$, which ring does it land on when it next returns to $G_4$?"*

We already know all three possible paths:
1. **If $k$ is divisible by $4$ ($k = 4j$):**  
   $G_4(4j) \xrightarrow{/2} G_2(2j) \xrightarrow{/2} G_1(j) \xrightarrow{3x+1} G_4(\mathbf{3j})$.  
   New index: $\mathbf{\dfrac{3k}{4}}$ *(Contraction: $\times 0.75$)*.
2. **If $k \equiv 2 \pmod 4$ ($k = 4j + 2$):**  
   $G_4(4j+2) \xrightarrow{/2} G_2(2j+1) \xrightarrow{/2} G_4(\mathbf{j})$.  
   New index: $\mathbf{\dfrac{k - 2}{4}}$ *(Strong contraction: $\times 0.25$)*.
3. **If $k$ is odd ($k = 2m + 1$):**  
   $G_4(2m+1) \xrightarrow{/2} G_5(m) \xrightarrow{3x+1} G_4(\mathbf{3m + 2})$.  
   New index: $\mathbf{\dfrac{3k + 1}{2}}$ *(Expansion: $\times 1.50$)*.

The entire Collatz Conjecture is now compressed into one function $\Phi$ on the ring index $k$:
$$\Phi(k) = \begin{cases} \dfrac{3k}{4}, & k \equiv 0 \pmod 4, \\[6pt] \dfrac{k - 2}{4}, & k \equiv 2 \pmod 4, \\[6pt] \dfrac{3k + 1}{2}, & k \text{ odd.} \end{cases}$$

**[VISUAL / ANIMATION]**  
*On the $\Phi(k)$ plot, **$k_0 = 4$** ($x_0 = 6(4)+4 = 28$) takes just 7 junction returns to hit $k = 0$:  
$4 \xrightarrow{\times 3/4} 3 \xrightarrow{\text{odd}} 5 \xrightarrow{\text{odd}} 8 \xrightarrow{\times 3/4} 6 \xrightarrow{\times 1/4} 1 \xrightarrow{\text{odd}} 2 \xrightarrow{\times 1/4} \mathbf{0}$!*

On average, does $\Phi(k)$ grow or shrink?  
For multiplicative factors, the right average is the **geometric mean**. Across the four equally likely cases modulo $4$ ($0, 1, 2, 3$—one $\times\frac{3}{4}$, one $\times\frac{1}{4}$, and two $\times\frac{3}{2}$), the 4-step product is $\frac{3}{4} \times \frac{1}{4} \times \frac{3}{2} \times \frac{3}{2} = \frac{27}{64} \approx 0.42$. Taking the 4th root gives:
$$\left(\frac{27}{64}\right)^{1/4} \approx \mathbf{0.806} < 1.$$
On average, every visit to $G_4$ shrinks the ring index by **19.4%**, pulling trajectories inward toward $k = 0$ like gravity.

### What Have We Proved, and What Remains Open?
In the spirit of 3Blue1Brown, scientific honesty comes first:

This modulo $6$ framework **unconditionally proves**:
1. One-third of all integers ($G_6$ and $G_3$) form a transient entry zone incapable of holding any cycle.
2. The entire Collatz dynamics reduces to a 4-state closed core automaton centered at $G_4$ and a single first-return map $\Phi(k)$.
3. On the quotient graph, all flow closes onto $1 \to 4 \to 2 \to 1$, and the unique fixed-ring cycle is $k = 0$.

The **one remaining open step** is proving deterministically—without exception for *every* $k \ge 1$—that no rare sequence of odd expansions $\Phi(2m+1) = (3k+1)/2$ can ever conspire to diverge to infinity or form a hidden multi-step cycle.

Yet we are no longer staring at blind chaos: we are looking at a 6-ray geometric machine where a third of the universe drains away on its own, and every remaining orbit funnels through a single golden junction.
