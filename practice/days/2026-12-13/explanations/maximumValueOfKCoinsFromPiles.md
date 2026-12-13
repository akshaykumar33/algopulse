# Maximum Value of K Coins From Piles (LeetCode LC-2218)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2218](https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `maximumValueOfKCoinsFromPiles.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Coins from any pile can only be taken as a contiguous prefix from the top down.
- Precomputing prefix sums `pref[x]` for taking $x \le \min(\text{pile.length}, k)$ coins turns each pile into a single group in a **0/1 grouped knapsack** of capacity $k$.
- Iterating capacity `j` downward from `min(k, totalCoinsSoFar)` to `1` updates `dp[j] = max(dp[j], dp[j - x] + pref[x])`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(k \cdot \sum \text{len}_i)$ | Each pile processes at most $k$ capacities times its usable length ($\le 2000^2$). |
| **Space Complexity** | $O(k)$ | Rolling 1D `Float64Array(k + 1)` plus per-pile prefix array. |
| **Numeric Range** | $\le 2 \cdot 10^8$ | Fits comfortably in plain JS numbers. |

---

## 4. Edge Cases
- **Single pile / `k = sum(len)`:** Bounded by `total = min(k, total + limit)` so exact capacity `k` is always reachable.
- **Piles longer than `k`:** Capping prefix length at `min(pile.length, k)` avoids unnecessary work.
