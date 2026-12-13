# N-Queens II (LeetCode LC-52)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-52](https://leetcode.com/problems/n-queens-ii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `nQueensII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Place one queen per row using three integer bitmasks: `cols` (occupied columns), `diag1` (main diagonals shifted left each row), and `diag2` (anti-diagonals shifted right each row).
- Available columns in the current row are `avail = ((1 << n) - 1) & ~(cols | diag1 | diag2)`.
- Extract each lowest set bit `bit = avail & -avail` to recurse in $O(1)$ per candidate position without allocating any 2D board.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n!)$ | Bitmask pruning explores only valid queen placements ($n \le 9$). |
| **Space Complexity** | $O(n)$ | Recursion call stack of depth $n$. |
| **Numeric Range** | $\le 352$ | Outputs fit in 10 bits; bitmasks use 9 bits. |

---

## 4. Edge Cases
- **`n = 1`:** Returns `1`.
- **`n = 2, 3`:** Returns `0` because no valid placements exist.
