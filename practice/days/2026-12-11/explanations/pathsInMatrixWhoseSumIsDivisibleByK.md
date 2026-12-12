# Paths in Matrix Whose Sum Is Divisible by K (LeetCode LC-2435)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2435](https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/)
- **Difficulty:** Hard
- **Tags:** Dynamic Programming, Grid, Modulo Arithmetic
- **Solution File:** `pathsInMatrixWhoseSumIsDivisibleByK.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Remainder DP State:** Since $k \le 50$, let `dp[r][c][s]` be the number of paths from `(0, 0)` to `(r, c)` whose sum modulo $k$ equals $s$.
2. **Space Optimization:** Row `r` only depends on row `r - 1` (`prev`) and column `c - 1` (`curr`), reducing space to two flat `Int32Array(n * k)` buffers.
3. **Overflow-Free Addition:** Each cell receives contributions from at most two predecessors (`top` and `left`), each `< 10^9 + 7`, so their sum `< 2 \cdot 10^9 + 14 < 2^{31} - 1` fits in `Int32Array` with a single conditional subtraction `if (val >= MOD) val -= MOD`.

```mermaid
flowchart TD
    A[Init prev, curr Int32Array of size n * k] --> B[For each row r = 0..m-1]
    B --> C[Clear curr and loop col c = 0..n-1]
    C --> D[rem = grid r c mod k]
    D --> E[For s = 0..k-1: ns = s + rem mod k]
    E --> F[curr c, ns = prev c, s + curr c-1, s mod MOD]
    F --> G[Swap prev and curr]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(M \cdot N \cdot K)$ | $M \cdot N \le 5 \cdot 10^4$ cells, $K \le 50$ remainders ($\le 2.5 \cdot 10^6$ inner ops). |
| **Space Complexity** | $O(N \cdot K)$ | Two rolling `Int32Array` buffers of size $N \cdot K$. |

---

## 4. Edge Cases & Boundary Conditions
- **$1 \times 1$ grid:** `r = 0, c = 0` sets `curr[grid[0][0] % k] = 1`, returning `1` if `grid[0][0] % k === 0`, else `0`.
- **$k = 1$:** Every cell remainder is `0`, accumulating all $\binom{m+n-2}{m-1} \bmod (10^9+7)$ paths.

---

## 5. Idiomatic Implementation
Reference: `solutions/pathsInMatrixWhoseSumIsDivisibleByK.js`
