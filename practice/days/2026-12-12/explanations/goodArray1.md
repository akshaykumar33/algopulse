# Good Array 1 (CodeChef CC-GOOD1)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-GOOD1](https://www.codechef.com/problems/GOOD1)
- **Difficulty / Rating:** 1857
- **Tags:** codechef, dp, subarrays
- **Solution File:** `goodArray1.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Fresh-Value Replacement Property:** Since any changed element $A_i$ can be set to an arbitrary integer $x$, assigning each changed index a globally distinct fresh integer guarantees that every subarray containing at least one changed index automatically has a unique element and is therefore **good**.
2. **Decomposition into Beautiful Segments:** Consequently, if we keep a subset of indices unchanged, every maximal contiguous segment $[l, r]$ of unchanged indices must be **beautiful** (all subarrays of $A[l..r]$ are good), while adjacent kept segments are separated by at least one changed index.
3. **Interval Precomputation + Linear DP:** Precompute `isGood[l][r]` in $O(N^2)$ by maintaining frequency counts and the count of elements with frequency $1$, then compute `isBeau[l][r] = isGood[l][r] && isBeau[l+1][r] && isBeau[l][r-1]`. Finally, `dp[i]` (minimum changes for prefix $1..i$) takes $\min(dp[i-1] + 1, \min_{l \le i, \text{isBeau}[l][i]} (l = 1 ? 0 : dp[l-2] + 1))$.

```mermaid
flowchart TD
    A[Precompute isGood l,r in O N^2] --> B[Compute isBeau l,r via interval DP]
    B --> C[Run 1D DP for prefix 1..i]
    C --> D[Change i: dp i-1 + 1]
    C --> E[Keep l..i & change l-1: dp l-2 + 1]
    D --> F[dp N = minimum changes]
    E --> F
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N^2)$ | $\sum N^2 \le 500^2 = 2.5 \cdot 10^5$, well within time limits. |
| **Space Complexity** | $O(N^2)$ | Flat `Uint8Array` tables of size $(N+2)^2$. |

## 4. Edge Cases & Boundary Conditions
- **$N = 2$:** Either `[x, x]` (cost 1) or `[x, y]` (cost 0).
- **Separated Segments:** Transition `dp[l - 2] + 1` ensures index `l - 1` is explicitly changed rather than reusing `dp[l - 1]` where `l - 1` might have been kept.
