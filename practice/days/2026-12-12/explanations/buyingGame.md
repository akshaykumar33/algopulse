# Buying Game (CodeChef CC-BUYGAME)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-BUYGAME](https://www.codechef.com/problems/BUYGAME)
- **Difficulty / Rating:** 1852
- **Tags:** codechef, greedy, math
- **Solution File:** `buyingGame.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Permutation Formulation:** Buying one distinct item on each of the $N$ days defines a permutation $\pi$, where $\pi(i) = i$ costs $B_i$ and $\pi(i) \ne i$ costs $A_{\pi(i)}$.
2. **Derangement Constraint:** Let $S = \{i : \pi(i) = i\}$ be the set of fixed points. A permutation with fixed-point set $S$ exists if and only if $N - |S| \ne 1$ (since $1$ remaining element cannot form a derangement).
3. **Greedy Adjustment:** The cost for fixed-point set $S$ is $\sum A_i + \sum_{i \in S} (B_i - A_i)$. Taking all $i$ with $B_i - A_i < 0$ is valid unless its count is $N - 1$, in which case we either add the single non-negative $d_p$ or drop the least-negative $d_q$.

```mermaid
flowchart TD
    A[Compute d i = B i - A i and count negative d i] --> B{cnt == N - 1?}
    B -- No --> C[Sum A + sum of negative d i]
    B -- Yes --> D[Try adding min non-negative d or removing max negative d]
    D --> E[Output minimum cost]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Single pass to compute $d_i$ and extrema. |
| **Space Complexity** | $O(N)$ | Typed arrays for $A$ and $B$. |

## 4. Edge Cases & Boundary Conditions
- **$N = 1$:** Must buy item 1 on day 1, so cost is $B_1$.
- **Integer Range:** $\sum A_i \le 2 \cdot 10^5 \cdot 10^9 = 2 \cdot 10^{14} \ll 2^{53} - 1$, safe in plain JS `Number`.
