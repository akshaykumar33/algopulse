# Sequence (Easy) (CodeChef CC-SEQ1)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SEQ1](https://www.codechef.com/problems/SEQ1)
- **Difficulty / Rating:** 1854
- **Tags:** codechef, combinatorics, inclusion-exclusion
- **Solution File:** `sequenceEasy.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Tail-Sum Identity:** Using $f(P) = \sum_{m=0}^{N-1} [f(P) > m]$, a permutation $P$ has $f(P) > m$ iff the set $P[1 \dots m]$ is **not good** (contains no $K$ consecutive integers).
   Let $B_m$ be the number of bad subsets of $\{1, \dots, N\}$ of size $m$. Each bad subset forms the prefix of $m!(N-m)!$ permutations, so:
   $$\sum_{P \in S_N} f(P) = \sum_{m=0}^{N-1} B_m \cdot m!(N - m)!$$
2. **Stars and Bars with Upper Bound:** The $N - m$ excluded elements partition the $m$ chosen elements into $r = N - m + 1$ gaps, each of size at most $K - 1$. By inclusion-exclusion over gaps exceeding size $K - 1$:
   $$B_m = \sum_{j=0}^{\lfloor m / K \rfloor} (-1)^j \binom{r}{j} \binom{m - jK + r - 1}{r - 1}$$

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N^2 / K)$ per test case ($\le \sum N^2 \le 4 \cdot 10^6$ total) | Inclusion-exclusion sum has $\lfloor m/K \rfloor + 1$ terms for each $m < N$. |
| **Space Complexity** | $O(N_{\max})$ | Precomputed factorials and inverse factorials up to $2005$. |

---

## 4. Edge Cases & Boundary Conditions
- **$m < K$:** No subset of size $m$ can contain $K$ consecutive elements, so $B_m = \binom{N}{m}$ directly.
- **$m = N$:** Since $K \le N$, the full set $[1, N]$ is always good ($B_N = 0$).
- **Modular arithmetic:** Uses 15-bit split multiplication mod $998244353$ to avoid 53-bit precision loss.
