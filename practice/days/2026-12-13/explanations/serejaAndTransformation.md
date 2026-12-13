# Sereja and Transformation (CodeChef CC-SEATRSF)

- **ID:** CC-SEATRSF | **Rating:** 1914 | **File:** `solutions/serejaAndTransformation.js`

## Core Insight
Each transformation $b_i = \min(a) - a_i + \sum a_j$ reflects $a_i$ around a constant, leaving $\max(r) - \min(r) = \max(a) - \min(a)$ invariant for all $k \ge 0$. Thus we count sequences of length $N$ in $[1, M]$ with $\max - \min = q$: $(M - q)((q + 1)^N - 2q^N + (q - 1)^N) \pmod{10^9+7}$ for $1 \le q < M$, and $0$ for $q \ge M$.

## Complexity
- **Time:** $O(\log N)$ per test case via `BigInt` modular exponentiation.
- **Space:** $O(1)$.

## Edge Cases
- $q \ge M$ yields `0`; $N = 1, q \ge 1$ naturally evaluates to `0`.
