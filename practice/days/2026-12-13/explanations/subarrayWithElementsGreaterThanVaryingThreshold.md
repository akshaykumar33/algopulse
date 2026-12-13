# Subarray With Elements Greater Than Varying Threshold (LeetCode LC-2334)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2334](https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, monotonic-stack, array
- **Solution File:** `subarrayWithElementsGreaterThanVaryingThreshold.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Equivalent Product Condition:** A subarray of length $k$ has all elements $> \text{threshold} / k$ iff $\min(\text{subarray}) \cdot k > \text{threshold}$.
2. **Maximal Span per Minimum:** If `nums[i]` is the minimum of some valid subarray $[l, r]$, expanding $[l, r]$ to the maximal open interval $(\text{left}[i], \text{right}[i])$ where all elements are $\ge \text{nums}[i]$ only increases $k$ while keeping the minimum unchanged, strictly preserving validity.
3. **Monotonic Stack:** Compute `left[i]` (nearest smaller element to the left) and `right[i]` (nearest smaller element to the right) in two $O(n)$ passes. Check if any `nums[i] * (right[i] - left[i] - 1) > threshold`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n)$ | Two monotonic stack scans and one linear verification pass. |
| **Space Complexity** | $O(n)$ | `left`, `right`, and `st` (`Int32Array`). |
| **Recursion Depth** | $O(1)$ | Fully iterative. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$:** Returns `1` if `nums[0] > threshold`, else `-1`.
- **Large products (`nums[i] * k <= 10^14`):** Fits comfortably in plain JS `Number` ($\le 9 \cdot 10^{15}$).
- **Duplicate elements:** Using `>=` while popping ensures maximal spans are still explored by at least one occurrence of the minimum.
