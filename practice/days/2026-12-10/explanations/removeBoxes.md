# Remove Boxes (LeetCode LC-546)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-546](https://leetcode.com/problems/remove-boxes/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `removeBoxes.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Compressing consecutive identical boxes into runs `(col[l], cnt[l])` is always optimal because removing adjacent same-color boxes together yields $(a + b)^2 > a^2 + b^2$.
2. Define `dp(l, r, k)` as the maximum points from runs `[l..r]` given $k$ extra boxes of color `col[l]` attached to run `l`.
3. Either remove run `l` together with the $k$ extra boxes immediately, or remove `[l+1..p-1]` first to merge `k + cnt[l]` boxes with a later matching run `p` (`col[p] === col[l]`).

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N^4)$ worst-case (compressed runs) | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(N^3)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(N)$ ($N \le 100$) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Single box or single color (`[1, 1, 1]` -> `9`).
- All distinct colors (`[1, 2, 3, 4]` -> `4`).
- Interleaved matches separated by sub-intervals (`[1, 3, 2, 2, 2, 3, 4, 3, 1]` -> `23`).

---

## 5. Implementation Reference
- Solution: [`removeBoxes.js`](../solutions/removeBoxes.js)
- Tests: [`removeBoxes.json`](../tests/removeBoxes.json)
