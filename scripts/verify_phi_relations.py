#!/usr/bin/env python3
"""
Numerical verification of the relations between the first-return operator Phi
and the classical Collatz maps, as summarised in README.md ("Supporting Analysis").

Run:  python3 scripts/verify_phi_relations.py [N_TERMINATION]
Each check asserts its claim and prints a one-line result. Pure Python 3, no dependencies.
"""
import itertools
import math
import random
import sys

N_TERM = int(sys.argv[1]) if len(sys.argv) > 1 else 2_000_000   # Phi-termination range
N = 200_000                                                      # range for exact identities


def phi(k):
    if k % 4 == 0:
        return 3 * k // 4
    if k % 4 == 2:
        return (k - 2) // 4
    return (3 * k + 1) // 2


def branch(k):
    return "a" if k % 4 == 0 else ("b" if k % 4 == 2 else "c")


def C(x):
    return x // 2 if x % 2 == 0 else 3 * x + 1


def T(n):
    return n // 2 if n % 2 == 0 else (3 * n + 1) // 2


def v2(x):
    v = 0
    while x % 2 == 0:
        x //= 2
        v += 1
    return v


def S(n):
    return (3 * n + 1) >> v2(3 * n + 1)


def report(name, ok, extra=""):
    print(f"[{'OK' if ok else 'FAIL'}] {name} {extra}")
    assert ok, name


# 1. Phi is the first-return map of C to A = {x = 4 (mod 6)}
def first_return_ok():
    for k in range(N):
        y = C(6 * k + 4)
        while y % 6 != 4:
            y = C(y)
        if (y - 4) // 6 != phi(k):
            return False
    return True


report(f"Phi = first return of C to {{x = 4 mod 6}} (k < {N})", first_return_ok())


# 2. Syracuse map is an acceleration of Phi: (S(2k+1)-1)/2 = Phi^tau(k), tau = ceil(v2(6k+4)/2)
def accel_ok():
    for k in range(N):
        n = 2 * k + 1
        v = v2(3 * n + 1)
        x = k
        for _ in range((v + 1) // 2):
            x = phi(x)
        if x != (S(n) - 1) // 2:
            return False
    return True


report(f"S = Phi^tau, tau = ceil(v2(6k+4)/2) (k < {N})", accel_ok())

# 3. Phi-word = concatenation over Syracuse steps of b^(ceil(v/2)-1) (a if v even else c)
random.seed(0)
sample = list(range(1, 20000)) + [random.getrandbits(80) for _ in range(2000)]


def word_ok():
    for k in sample:
        w1, x = "", k
        for _ in range(60):
            w1 += branch(x)
            x = phi(x)
        w2, n = "", 2 * k + 1
        while len(w2) < 60:
            v = v2(3 * n + 1)
            w2 += "b" * ((v + 1) // 2 - 1) + ("a" if v % 2 == 0 else "c")
            n = (3 * n + 1) >> v
        if w1 != w2[:60]:
            return False
    return True


report("Phi-word = encoding of Syracuse valuations", word_ok())


# 4. Collatz parity vector from x = 6k+4 parses into blocks a=EEO, b=EE, c=EO
def parity_ok():
    for k in list(range(20000)) + [random.getrandbits(80) for _ in range(2000)]:
        x, pv = 6 * k + 4, ""
        for _ in range(300):
            pv += "E" if x % 2 == 0 else "O"
            x = C(x)
        i, w = 0, ""
        while i + 6 <= len(pv) and len(w) < 40:
            if pv[i:i + 3] == "EEO":
                w += "a"; i += 3
            elif pv[i:i + 2] == "EE":
                w += "b"; i += 2
            elif pv[i:i + 2] == "EO":
                w += "c"; i += 2
            else:
                return False
        x, w2 = k, ""
        for _ in range(len(w)):
            w2 += branch(x)
            x = phi(x)
        if w != w2:
            return False
    return True


report("Collatz parity-vector block parse (EEO, EE, EO) = Phi branches", parity_ok())

# 5. Preimage counts of Phi on N0: 1 if k' = 1 (mod 3) else 2
M = 3000
cnt = [0] * M
for k in range(4 * M + 3):
    y = phi(k)
    if y < M:
        cnt[y] += 1
report("Phi preimage counts (1 if k'=1 mod 3, else 2)",
       all(cnt[y] == (1 if y % 3 == 1 else 2) for y in range(M)))

# 6. Fixed points and their preimages (non-conjugacy invariants)
R = range(-60, 60)
pre = lambda f, y: [k for k in R if f(k) == y]
report("Phi on Z: fixed points {-1,0}; preimages of 0 = {0,2}, of -1 = {-2,-1}",
       [k for k in R if phi(k) == k] == [-1, 0] and pre(phi, 0) == [0, 2] and pre(phi, -1) == [-2, -1])
report("T on Z: fixed points {-1,0}; preimages of 0 = {0}, of -1 = {-2,-1}",
       [k for k in R if T(k) == k] == [-1, 0] and pre(T, 0) == [0] and pre(T, -1) == [-2, -1])
report("S on odd n: unique fixed point 1 with infinitely many preimages (1,5,21,85,...)",
       [n for n in range(1, 10 ** 5, 2) if S(n) == n] == [1]
       and [n for n in range(1, 2000, 2) if S(n) == 1] == [1, 5, 21, 85, 341, 1365])
report("C has no fixed point on N", all(C(x) != x for x in range(1, 10 ** 5)))

# 7. Haar measure of cylinders [w] equals 2^-depth(w) (a,b have depth 2; c has depth 1), |w| <= 4
Mbits = 18
counts = {}
for k in range(2 ** Mbits):
    x, s = k, ""
    for _ in range(4):
        s += branch(x)
        x = phi(x)
    for L in range(1, 5):
        counts[s[:L]] = counts.get(s[:L], 0) + 1
bad = 0
for L in range(1, 5):
    for w in map("".join, itertools.product("abc", repeat=L)):
        d = sum(1 if ch == "c" else 2 for ch in w)
        if d <= Mbits and counts.get(w, 0) != 2 ** (Mbits - d):
            bad += 1
report("cylinder measures = 2^-depth (|w| <= 4)", bad == 0)

# 8. Lyapunov exponent under Haar-typical starts: (3/4)ln(3/4) = ln((27/64)^(1/4))
random.seed(1)
tot = 0.0
for _ in range(20000):
    k = random.getrandbits(400) + 2 ** 399
    x = k
    for _ in range(40):
        x = phi(x)
    tot += (math.log(x) - math.log(k)) / 40
emp, pred = tot / 20000, 0.75 * math.log(0.75)
report("mean log-multiplier per Phi step", abs(emp - pred) < 0.01,
       f"empirical {emp:.4f}, predicted {pred:.4f}; (27/64)^(1/4) = {(27/64)**0.25:.6f} = (3/4)^(3/4) = {0.75**0.75:.6f}")

# 9. c-run family k = 2^N t - 1: Phi follows branch c exactly N times and multiplies by ~ (3/2)^N
ok = True
for Nn, t in [(10, 1), (30, 1), (30, 5), (80, 1)]:
    k = 2 ** Nn * t - 1
    x = k
    for _ in range(Nn):
        ok &= branch(x) == "c"
        x = phi(x)
    ok &= x == 3 ** Nn * t - 1
report("c-runs: Phi^N(2^N t - 1) = 3^N t - 1  (obstruction to finite-memory Lyapunov functions)", ok)

# 10. Phi reaches 0 for all k below the bound; stopping-time function sigma decreases by exactly 1
mx = 0
for k in range(N_TERM):
    x, s = k, 0
    while x != 0:
        x = phi(x)
        s += 1
        assert s < 10 ** 4, f"no termination within 10^4 steps for k={k}"
    mx = max(mx, s)
report(f"Phi reaches 0 for all k < {N_TERM}", True, f"(max steps {mx})")
