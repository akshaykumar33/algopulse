# Consecutive Subsequence (Codeforces 977F)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [977F](https://codeforces.com/problemset/problem/977/F)
- **Difficulty / Rating:** 1700
- **Tags:** dp
- **Solution File:** `consecutiveSubsequence.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Value-Indexed DP:** Let `dp.get(v)` denote the maximum length of a valid consecutive subsequence ending with value `v`. Processing $a_i$ from left to right:
   $$dp[a_i] = \max\bigl(dp[a_i],\, dp[a_i - 1] + 1\bigr).$$
2. **Maximum Tracking & Reconstruction:** Track `(bestLen, bestVal, bestIdx)` whenever `cand > bestLen`. Walking backwards from `i = bestIdx` down to `0` and greedily matching `a[i] === cur` (decrementing `cur` from `bestVal` down to `bestVal - bestLen + 1`) recovers the exact 1-based indices in increasing order.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n)$ expected | Hash map `Map` lookup/update per element + single backward reconstruction scan ($n \le 2 \cdot 10^5$). |
| **Space Complexity** | $O(n)$ | `Int32Array(n)` and `Map` with at most $n$ keys. |

---

## 4. Edge Cases & Boundary Conditions
- **Duplicate values (`3, 3, 4`):** `if (cand > prev)` ensures a worse chain ending at `v` never overwrites a longer earlier chain for `v`.
- **Strictly decreasing array (`10, 9, 8, 7`):** `bestLen = 1`, outputs first index `1`.
- **Large values ($a_i \le 10^9$):** `Map` handles arbitrary integer keys without coordinate compression.
