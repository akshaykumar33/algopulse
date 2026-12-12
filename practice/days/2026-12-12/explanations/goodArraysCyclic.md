# Good Arrays (Cyclic) (CodeChef CC-CNTGOODARR)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CNTGOODARR](https://www.codechef.com/problems/CNTGOODARR)
- **Difficulty / Rating:** 1851
- **Tags:** codechef, combinatorics, math
- **Solution File:** `goodArraysCyclic.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Complement Symmetry:** Negating a cyclic subarray $C$ of length $K = N / 2$ yields sum $S - 2 S_C < 0 \iff S_C > S_{\bar{C}}$, where $\bar{C}$ is also a cyclic subarray of length $K$.
2. **Characterization of Bad Arrays:** $A$ is **not** good iff $S_C \le S_{\bar{C}}$ for all cyclic subarrays $C$ of length $K$, which by symmetry forces $S_C = S_{\bar{C}} = S / 2$ for every cyclic window of length $K$.
3. **Periodicity Equivalence:** Sliding the cyclic window by $1$ gives $S_{C_{i+1}} - S_{C_i} = A_{i+K} - A_i = 0$, so $A$ is bad iff $A_i = A_{i+K}$ for all $1 \le i \le K$. Conversely, any $K$-periodic array makes every cyclic window of length $K$ sum to $S / 2$.
4. **Complementary Counting:**
   $$\text{Ans} = \prod_{i=1}^{N} \left(\sum_{j=1}^{N} M_{i,j}\right) - \prod_{i=1}^{K} \left(\sum_{j=1}^{N} M_{i,j} \cdot M_{i+K,j}\right) \pmod{10^9 + 7}$$

```mermaid
flowchart TD
    A[Read N x N binary matrix M] --> B[Compute Total = prod of row popcounts]
    B --> C[Compute Bad = prod over i=1..N/2 of common 1s in row i and i+N/2]
    C --> D[Output Total - Bad mod 1e9+7]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N^2)$ | Scans $N \times N$ matrix ($\sum N^2 \le 10^4$). |
| **Space Complexity** | $O(N^2)$ | Stores the $N$ row strings. |

## 4. Edge Cases & Boundary Conditions
- **Zero Row:** If any row is all `'0'`s, both `tot` and `bad` (or `tot = 0`) correctly yield `0`.
- **Modular Subtraction:** `(tot - bad + MOD) % MOD` prevents negative remainders.
