# Equality Etiquette (CodeChef CC-EQUAL2)

- **Platform:** CodeChef ([CC-EQUAL2](https://www.codechef.com/problems/EQUAL2)) | **Rating:** 1898 | **File:** `equalityEtiquette.js`

## Core Intuition
- Let $D = |A - B|$. On move $i$, whether $i$ is odd (add $i$ to $A$ or $B$) or even (subtract $i$ from $A$ or $B$), we can always change $A - B$ by either $+i$ or $-i$.
- Thus $k$ moves can equalize $A$ and $B$ iff $\sum_{i=1}^k s_i \cdot i = D$ for some $s_i \in \{+1, -1\}$.
- With $S_k = \frac{k(k+1)}{2}$, this is feasible iff $S_k \ge D$ and $S_k \equiv D \pmod 2$ (any non-negative even difference $S_k - D = 2m$ can be realized by negating a subset of $\{1, \dots, k\}$ summing to $m$).
- Since $S_k \bmod 2$ cycles with period 4, a valid $k$ always exists (never `-1`).

## Complexity
- **Time:** $O(1)$ per test case ($T \le 10^5$).
- **Space:** $O(1)$.

## Edge Cases
- $A = B$ ($D = 0$) returns `0`.
- Use `% 2 !== 0` rather than `& 1` for parity safety; `S_k` reaches $\approx 10^9$ when $D = 10^9$.
