# Subarrays Distinct Element Sum of Squares II (LeetCode LC-2916)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2916](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, segment-tree, lazy-propagation, dp
- **Solution File:** `subarraysDistinctElementSumOfSquaresII.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Incremental Right-Endpoint Contribution:** Let $c[l]$ be the distinct count of subarray `nums[l..r-1]`, and $S_2 = \sum_{l=0}^{r} c[l]^2$. When appending `nums[r]` whose previous occurrence is `last`, only subarrays starting in $[L, r]$ with $L = \text{last} + 1$ gain a new distinct element ($c[l] \leftarrow c[l] + 1$).
2. **Algebraic Square Update:** Since $(x + 1)^2 - x^2 = 2x + 1$, updating $c[l] \leftarrow c[l] + 1$ for $l \in [L, r]$ changes $S_2$ by:
   $$\Delta S_2 = 2 \sum_{l=L}^{r} c[l] + (r - L + 1)$$
3. **Fused Lazy Segment Tree:** A single recursive segment tree over $[0, n - 1]$ with `Float64Array` sums and `Int32Array` lazy tags performs both querying $\sum_{l=L}^{r} c[l]$ and range-adding `+1` in one combined `queryAndAdd` traversal.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \log n)$ | Each of $n$ elements performs one fused segment-tree query+update. |
| **Space Complexity** | $O(n)$ | `Float64Array(4n)`, `Int32Array(4n)`, and `lastPos` lookup table. |
| **Recursion Depth** | $O(\log n)$ | Segment tree height $\le 18$ for $n \le 10^5$. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$:** Returns `1`.
- **All identical elements:** $L = r$ at every step except $r = 0$, adding `1` each time.
- **Numeric safety:** Total segment tree sum $\le n^2 / 2 = 5 \cdot 10^9$ and $\Delta S_2 \le 10^{10}$, exact in `Float64Array` / plain JS `Number` ($\le 9 \cdot 10^{15}$), taking `% (10^9 + 7)` on `s2` and `ans`.
