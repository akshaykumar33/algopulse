# Get the Maximum Score (LeetCode LC-1537)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1537](https://leetcode.com/problems/get-the-maximum-score/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `getTheMaximumScore.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Since `nums1` and `nums2` are strictly increasing, common elements act as bridges partitioning both arrays into independent segments.
- Between any two consecutive bridges, we can only walk along one array, so we independently accumulate `s1` and `s2` with two pointers advancing the smaller value.
- Whenever `nums1[i] === nums2[j]`, both paths merge optimally to `max(s1, s2) + nums1[i]`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n_1 + n_2)$ | Single linear two-pointer scan over both sorted arrays. |
| **Space Complexity** | $O(1)$ | Only constant scalar accumulators and indices. |
| **Numeric Range** | $\le 10^{12}$ | Max un-modded path sum is $10^5 \cdot 10^7 \ll 9 \cdot 10^{15}$; modulo is taken only at return. |

---

## 4. Edge Cases
- **Premature modulo trap:** Taking `% (10^9 + 7)` before `max(s1, s2)` would corrupt comparisons; keeping exact un-modded sums until return prevents WA.
- **Disjoint arrays / length 1:** Remaining tail loops flush both arrays before taking the final `max`.
