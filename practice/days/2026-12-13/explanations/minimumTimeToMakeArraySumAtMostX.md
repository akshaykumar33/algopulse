# Minimum Time to Make Array Sum At Most x (LeetCode LC-2809)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2809](https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumTimeToMakeArraySumAtMostX.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Resetting an index more than once never improves the result over resetting it only at the latest chosen time, so at most $n$ seconds need to be considered ($0 \le t \le n$).
- By the rearrangement inequality, for any chosen subset of $t$ indices reset at times $1, 2, \dots, t$, we should sort them in ascending order of `nums2[i]` so larger growth rates are zeroed later.
- Sort all `(nums2[i], nums1[i])` ascending by `nums2[i]` and run 0/1 DP `dp[j]` (max reduction from picking `j` items). The smallest `t` satisfying `sum1 + t * sum2 - dp[t] <= x` is the answer.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n^2)$ | Sorting takes $O(n \log n)$ and the 1D DP takes $O(n^2)$ for $n \le 1000$. |
| **Space Complexity** | $O(n)$ | Sorted pair array and rolling `Float64Array(n + 1)`. |
| **Numeric Range** | $\le 10^9$ | Safe within plain JS numbers ($\le 9 \cdot 10^{15}$). |

---

## 4. Edge Cases
- **`sum1 <= x` initially:** Immediately returns `0`.
- **Zero increments (`nums2[i] === 0`) or impossible target:** Checked cleanly up to `t = n`, returning `-1` if unachievable.
