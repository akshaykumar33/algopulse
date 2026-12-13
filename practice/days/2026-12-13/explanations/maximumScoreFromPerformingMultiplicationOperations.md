# Maximum Score from Performing Multiplication Operations (LeetCode LC-1770)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1770](https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `maximumScoreFromPerformingMultiplicationOperations.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- After performing $i$ operations ($0 \le i < m$), if $l$ elements have been taken from the front of `nums`, then exactly $r = i - l$ elements must have been taken from the back.
- Thus the remaining subarray is uniquely determined by `(i, l)`, giving right index `n - 1 - (i - l)`.
- Iterating bottom-up from $i = m - 1$ down to $0$ and $l = 0$ up to $i$ allows rolling 1D DP:
  `dp[l] = max(multipliers[i] * nums[l] + dp[l + 1], multipliers[i] * nums[n - 1 - (i - l)] + dp[l])`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(m^2)$ | Two nested triangular loops over $0 \le l \le i < m$. |
| **Space Complexity** | $O(m)$ | Single `Float64Array(m + 1)` reused across rows. |
| **Numeric Range** | $\le 3 \cdot 10^8$ | Safe within plain JS numbers ($\le 9 \cdot 10^{15}$). |

---

## 4. Edge Cases
- **All negative scores:** Comparing `takeLeft` vs `takeRight` directly (never clamping to 0) handles negative optimal totals (`m = n = 1`, negative values).
- **Large `n`, small `m`:** Only $O(m)$ states are tracked regardless of $n \le 10^5$.
