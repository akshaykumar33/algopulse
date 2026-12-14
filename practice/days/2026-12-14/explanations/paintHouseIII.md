# Paint House III (LeetCode LC-1473)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1473](https://leetcode.com/problems/paint-house-iii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `paintHouseIII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Let `dp[c][t]` be the minimum cost to paint houses `0..i` such that house `i` has color `c` and there are `t` neighborhoods.
- If house `i` is already painted (`houses[i] !== 0`), only color `houses[i]` is allowed with `0` extra cost; otherwise try all `c ∈ [1, n]` with `cost[i][c - 1]`.
- Precomputing the smallest (`m1`, `c1`) and second-smallest (`m2`) costs across colors for each `t - 1` makes each transition $O(1)$: `min(dp[c][t], (c === c1[t-1] ? m2[t-1] : m1[t-1])) + add`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(m \cdot n \cdot \text{target})$ | $O(1)$ per `(i, c, t)` state using precomputed top-2 minimums per `t`. |
| **Space Complexity** | $O(n \cdot \text{target})$ | Rolling `Int32Array` DP buffers. |
| **Numeric Range** | $\le 10^6$ | $m \le 100$, $\text{cost}[i][j] \le 10^4$, so total cost $\le 10^6$. |

---

## 4. Edge Cases
- **Already painted houses (`houses[i] !== 0`):** Must keep existing color with zero cost; if neighborhoods exceed `target`, returns `-1`.
- **$n = 1$:** Only `target = 1` is achievable (`m2` stays `INF`, `t = 1` uses same-color transition).
