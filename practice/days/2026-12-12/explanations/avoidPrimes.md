# Avoid Primes (CodeChef CC-AVOIDPRIME)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-AVOIDPRIME](https://www.codechef.com/problems/AVOIDPRIME)
- **Difficulty / Rating:** 1883
- **Tags:** codechef, constructive, number-theory
- **Solution File:** `avoidPrimes.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Lower Bound for $N \ge 4$:** Both $2$ and $3$ are primes, and the only non-prime smaller than $3$ is $1$. In the subgraph of edges whose minimum is non-prime, $2$ and $3$ can only connect to $1$. Together they form at most `[2, 1, 3]`; since $N \ge 4$, at least one edge leaves `{1, 2, 3}` from $2$ or $3$ to an element $\ge 4$, forcing $\min$ to be $2$ or $3$ (prime). Thus $f(P) \ge 1$ for all $N \ge 4$.
2. **Exact Construction Achieving $f(P) = 1$:** Start with `[2, 1, 3, 5]` (only `(3, 5)` has prime minimum $3$), then alternate composites $c_k$ and primes $p_{k+3}$ starting with $4$: `[4, 7, 6, 11, 8, 13, ...]`, appending any remaining composites at the end.
3. **Proof of Validity:** Since all odd primes satisfy $p_{k+3} \ge 7 + 2(k-1) = 2k + 5$, the number of composites $< p_{k+3}$ is $p_{k+3} - k - 4 \ge k + 1$, guaranteeing $c_{k+1} < p_{k+3}$. Hence every prime $p_{k+3}$ is sandwiched between two smaller composites $c_k, c_{k+1}$, contributing $0$ prime-minimum edges.

```mermaid
flowchart LR
    A["2 - 1 - 3 (min=1)"] -->|"only bad edge (min=3)"| B["5 - 4 (min=4)"]
    B --> C["4 - 7 - 6 (min=4,6)"]
    C --> D["6 - 11 - 8 ... + remaining composites"]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log \log N + \sum N)$ | Single global sieve up to $2 \cdot 10^5$, then $O(N)$ construction per test. |
| **Space Complexity** | $O(N)$ | Sieve table and output buffer of size $N$. |

## 4. Edge Cases & Boundary Conditions
- **$N = 2$ and $N = 3$:** Achieve $f(P) = 0$ via `[1, 2]` and `[2, 1, 3]`.
- **$N = 4$:** `[2, 1, 3, 4]` achieves $f(P) = 1$.
