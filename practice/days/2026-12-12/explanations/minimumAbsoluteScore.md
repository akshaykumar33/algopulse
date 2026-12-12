# Minimum Absolute Score (CodeChef CC-MINABS)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MINABS](https://www.codechef.com/problems/MINABS)
- **Difficulty / Rating:** 1836
- **Tags:** codechef, greedy, math
- **Solution File:** `minimumAbsoluteScore.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Shift Cost Equivalence:** Let $d_i = (B_i - A_i + 26) \bmod 26 \in [0, 25]$. Shifting $A_i \to B_i$ adds $d_i$; shifting $B_i \to A_i$ subtracts $(26 - d_i) = 26 - d_i$ (when $d_i > 0$), which equals $d_i - 26$.
2. **Reachable Scores:** Let $S = \sum_{i=1}^N d_i$ and let $m$ be the count of indices with $d_i > 0$. Choosing the second operation on $k \in [0, m]$ of those indices yields score $S - 26k$.
3. **Always Bracketed Near Zero:** Since $d_i \le 25$, $S \le 25m < 26m$, so both $k = \lfloor S / 26 \rfloor$ and $k = \lceil S / 26 \rceil$ lie within $[0, m]$. Thus the answer is $\min(S \bmod 26,\ 26 - (S \bmod 26))$.

```mermaid
flowchart TD
    A[Compute S = sum of B i - A i mod 26] --> B[r = S mod 26]
    B --> C[Output min r, 26 - r]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Single linear pass over $A$ and $B$. |
| **Space Complexity** | $O(1)$ auxiliary | Constant counters only. |

## 4. Edge Cases & Boundary Conditions
- **$A = B$:** $S = 0$, $r = 0$, outputs $0$.
- **All $d_i = 25$:** $S = 25N < 26N$, $k = \lceil S / 26 \rceil \le N$ remains valid.
