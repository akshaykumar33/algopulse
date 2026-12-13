# Three Equal Parts (LeetCode LC-927)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-927](https://leetcode.com/problems/three-equal-parts/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, array, math
- **Solution File:** `threeEqualParts.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Equal Count of `1`s:** Every valid part must contain the exact same number of `1` bits. If total `ones === 0`, `[0, 2]` is always valid (since $n \ge 3$). If `ones % 3 !== 0`, return `[-1, -1]`.
2. **Trailing Zeros Fixed by the Last Part:** Because leading zeros are allowed and the third part ends at $n - 1$, the exact binary pattern (from its first `1` to the end, length `len = n - p3`) is uniquely determined by `arr[p3 .. n - 1]`.
3. **Exact Subarray Alignment:** Locate the starting `1`-indices `p1, p2, p3` of the 1st, `(ones/3 + 1)`-th, and `(2*ones/3 + 1)`-th `1`s. Verify `p1 + len <= p2`, `p2 + len <= p3`, and element-wise equality across all `len` positions.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n)$ | Three linear passes (count `1`s, locate `p1, p2, p3`, compare `len` bits). |
| **Space Complexity** | $O(1)$ | Constant auxiliary variables. |
| **Recursion Depth** | $O(1)$ | Fully iterative. |

---

## 4. Edge Cases & Boundary Conditions
- **All zeros (`[0, 0, 0, 0]`):** Returns `[0, 2]`, satisfying `i + 1 < j`.
- **Insufficient trailing zeros in part 1 or 2:** Caught by `p1 + len > p2 || p2 + len > p3`.
- **Minimum length ($n = 3$):** Handles `[0, 0, 0]`, `[1, 1, 1]`, and invalid mixes cleanly.
