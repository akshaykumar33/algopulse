# Caesar's Legions (Codeforces 118D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [118D](https://codeforces.com/problemset/problem/118/D)
- **Difficulty / Rating:** 1700
- **Tags:** dp
- **Solution File:** `caesarSLegions.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
Every valid arrangement decomposes uniquely into alternating maximal contiguous blocks of footmen (length $1 \le x \le k_1$) and horsemen (length $1 \le y \le k_2$).
1. **DP States:**
   - `dp0[i][j]`: number of valid arrangements of `i` footmen and `j` horsemen ending with a block of footmen.
   - `dp1[i][j]`: number of valid arrangements of `i` footmen and `j` horsemen ending with a block of horsemen.
2. **Transitions (mod $10^8$):**
   $$dp0[i][j] = \sum_{x=1}^{\min(i, k_1)} dp1[i - x][j], \qquad dp1[i][j] = \sum_{y=1}^{\min(j, k_2)} dp0[i][j - y],$$
   with base `dp0[0][0] = dp1[0][0] = 1`. Final answer is `(dp0[n1][n2] + dp1[n1][n2]) % 100000000`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n_1 n_2 (k_1 + k_2))$ | Up to $100 \cdot 100 \cdot 20 = 2 \cdot 10^5$ inner additions. |
| **Space Complexity** | $O(n_1 n_2)$ | Two flat `Int32Array` tables of size $(n_1 + 1)(n_2 + 1)$. |

---

## 4. Edge Cases & Boundary Conditions
- **Modulo is $10^8$, NOT $10^9 + 7$:** Specifically `100000000` per problem statement.
- **Infeasible runs (`2 4 1 1`):** Outputs `0` cleanly when no valid alternating block partition exists.
