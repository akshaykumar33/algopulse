# Sudoku Solver (LeetCode LC-37)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-37](https://leetcode.com/problems/sudoku-solver/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `sudokuSolver.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Represent used digits in each row, column, and $3 \times 3$ box using 9-bit masks (`rows`, `cols`, `boxes`).
- Collect all empty cell coordinates and solve via recursive backtracking with the Minimum Remaining Values (MRV) heuristic: at each step, select the unassigned cell with the fewest valid candidates `~(rows[r] | cols[c] | boxes[b]) & 511`.
- Iterate candidate bits with `avail & -avail`, toggle masks in $O(1)$, and stop immediately upon filling all empty cells.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(9^E)$ worst-case | $E \le 81$ empty cells; MRV pruning + bitmasking solves standard puzzles in $<1\text{ms}$. |
| **Space Complexity** | $O(1)$ | Fixed-size 9-element bitmask arrays, 512-entry popcount table, and recursion depth $\le 81$. |
| **Numeric Range** | $\le 511$ | 9-bit masks fit in 32-bit integers. |

---

## 4. Edge Cases
- **Single empty cell / nearly solved board:** Terminates in $O(1)$ recursive calls.
- **Minimal 17-clue boards:** MRV forces single-candidate cells first, keeping branching minimal.
