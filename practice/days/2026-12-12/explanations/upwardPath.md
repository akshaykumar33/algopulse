# Upward Path (CodeChef CC-UPPATH)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-UPPATH](https://www.codechef.com/problems/UPPATH)
- **Difficulty / Rating:** 1876
- **Tags:** codechef, greedy, prefix-suffix
- **Solution File:** `upwardPath.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Single Drop Column:** Any right-down path from $(1, 1)$ to $(2, N)$ stays in row $1$ up to some drop column $k$, moves down to $(2, k)$, and stays in row $2$ through $(2, N)$.
2. **Column Min/Max:** For each column $i$, let $L_i = \min(A_{1,i}, A_{2,i})$ and $H_i = \max(A_{1,i}, A_{2,i})$.
   - `prefMin[i]`: greedily pick the smallest of $\{L_i, H_i\}$ that is $\ge \text{prefMin}[i - 1]$ (minimum achievable row-1 value at column $i$).
   - `suffMax[i]`: going right-to-left, greedily pick the largest of $\{L_i, H_i\}$ that is $\le \text{suffMax}[i + 1]$ (maximum achievable row-2 value at column $i$).
3. **Drop Column Check:** Column $k$ is valid iff $(k = 0 \text{ or } \text{prefMin}[k - 1] \le L_k)$ AND $(k = N - 1 \text{ or } H_k \le \text{suffMax}[k + 1])$.

```mermaid
flowchart TD
    A[Compute L i = min and H i = max per column] --> B[Compute greedy prefMin left-to-right]
    B --> C[Compute greedy suffMax right-to-left]
    C --> D[Check if any drop column k satisfies prefMin k-1 <= L k and H k <= suffMax k+1]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Three linear passes over columns. |
| **Space Complexity** | $O(N)$ | Typed `Int32Array`s for `lo`, `hi`, `prefMin`, `suffMax`. |

## 4. Edge Cases & Boundary Conditions
- **$N = 2$:** Drop at $k = 0$ or $k = 1$ checked cleanly via boundary conditions.
- **Sentinel Values:** `INF = 1e9` exceeds $2N \le 4 \cdot 10^5$, and `-1` is below $1 \le A_{i,j}$.
