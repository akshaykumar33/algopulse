# Chef and sequence (CodeChef CC-UASEQ)

## Core Intuition
- At most $K \le \min(10, N - 2)$ elements change, so among the first $K + 2$ indices at least $2$ elements remain unchanged.
- Try all $\binom{\min(N, K+2)}{2} \le 66$ pairs $(i, j)$: if $(A_j - A_i) \bmod (j - i) = 0$, test $d = (A_j - A_i)/(j - i)$ and $a_0 = A_i - i \cdot d$ in $O(N)$ with early exit if mismatches $> K$.
- Pick the valid pair minimizing $(a_0, d)$ lexicographically.

## Complexity
- **Time:** $O(K^2 N)$
- **Space:** $O(N)$

## Edge Cases
- Negative differences / negative $a_0$.
- $N = 2, K = 0$ and large $|A_i| \le 10^9$.
