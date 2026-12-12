# Swap the Numbers (CodeChef CC-SWAPNUM31)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SWAPNUM31](https://www.codechef.com/problems/SWAPNUM31)
- **Difficulty / Rating:** 1869
- **Tags:** codechef, graphs, sorting
- **Solution File:** `swapTheNumbers.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Connected Component Structure:** Any index $i \in [0, N - K - 1]$ can swap with $N - 1$, any $j \in [K, N - 1]$ can swap with $0$, and $(0, N - 1)$ can swap whenever $K \le N - 1$.
2. **Three Regimes:**
   - $K \ge N$: No swaps are possible; output $A$ unchanged.
   - $2K \le N$: Every index lies in $[0, N - K - 1] \cup [K, N - 1]$, making the swap graph fully connected, so the entire array can be sorted.
   - $K < N < 2K$: Indices $[0, N - K - 1] \cup [K, N - 1]$ form one connected component (sort them jointly), while middle indices $[N - K, K - 1]$ are isolated and remain fixed.

```mermaid
flowchart TD
    A{Compare K and N} -->|K >= N| B[Print A unchanged]
    A -->|2K <= N| C[Sort entire array A]
    A -->|K < N < 2K| D[Extract & sort prefix 0..N-K-1 and suffix K..N-1]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log N)$ | Uses numeric `Int32Array.prototype.sort()`. |
| **Space Complexity** | $O(N)$ | Typed arrays for `arr` and swappable `sub`. |

## 4. Edge Cases & Boundary Conditions
- **Numeric Sort:** `Int32Array.prototype.sort()` sorts numerically, avoiding `Array.prototype.sort()`'s default lexicographic trap.
- **$K = N - 1$:** Only endpoints $0$ and $N - 1$ are swappable.
