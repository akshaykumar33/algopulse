# Subset MEX Counting (CodeChef CC-SUBMEXCNT)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SUBMEXCNT](https://www.codechef.com/problems/SUBMEXCNT)
- **Difficulty / Rating:** 1879
- **Tags:** codechef, combinatorics, math
- **Solution File:** `subsetMEXCounting.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Frequency Characterization:** Any non-decreasing array $A$ of length $N$ ($0 \le A_i < N$) corresponds bijectively to frequency counts $c_0, \dots, c_{N-1} \ge 0$ summing to $N$.
2. **Exact Condition for $\text{MEX}(B) = x$:** A subsequence of length $M$ has MEX equal to $x$ ($0 \le x \le M$) if and only if $c_0, \dots, c_{x-1} \ge 1$ and $N - c_x \ge M$ (i.e. $c_x \le N - M$).
3. **Hockey-Stick Closed Form:** By stars-and-bars and inclusion-exclusion on $c_x \le N - M$:
   $$\text{Ans}(M) = \sum_{x=0}^{M} \binom{2N - 1 - x}{N - 1} - \sum_{x=0}^{M-1} \binom{N + M - 2 - x}{N - 1} = \binom{2N}{N} - \binom{2N - 1 - M}{N} - \binom{N + M - 1}{N}$$

```mermaid
flowchart TD
    A[Precompute factorials & invFact up to 4e5] --> B[For each N compute C 2N, N]
    B --> C[For M = 1..N compute C 2N,N - C 2N-1-M,N - C N+M-1,N]
    C --> D[Print space-separated line mod 998244353]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N_{\max} + \sum N)$ | $O(N_{\max})$ factorial precomputation, $O(1)$ per $M$. |
| **Space Complexity** | $O(N_{\max})$ | Factorial and inverse factorial `Int32Array`s of size $4 \cdot 10^5$. |

## 4. Edge Cases & Boundary Conditions
- **$M = N$:** Only the whole array's MEX counts; $\binom{N - 1}{N} = 0$, leaving $\binom{2N}{N} - \binom{2N - 1}{N} = \binom{2N - 1}{N - 1}$.
- **Safe Modular Multiplication:** Uses 15-bit split multiplication so products never exceed $2^{53} - 1$.
