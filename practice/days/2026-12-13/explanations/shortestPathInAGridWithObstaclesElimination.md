# Shortest Path in a Grid with Obstacles Elimination (LeetCode LC-1293)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1293](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, bfs, matrix
- **Solution File:** `shortestPathInAGridWithObstaclesElimination.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Manhattan Shortcut:** If $k \ge m + n - 3$, we can eliminate every intermediate obstacle along a Manhattan shortest path and reach $(m - 1, n - 1)$ in $m + n - 2$ steps (with $0$ when $m = n = 1$).
2. **Dominance-Pruned BFS:** Otherwise $k < m + n - 2 < 80$. Track `maxRem[r * n + c]` = maximum remaining obstacle eliminations seen when visiting cell `(r, c)`. Because BFS explores states in non-decreasing step count, any later visit to `(r, c)` with `nrem <= maxRem[idx]` is strictly dominated and pruned.
3. **Typed Queues:** Flat `Int32Array` queues (`qr`, `qc`, `qrem`, `qd`) with a `head++` pointer eliminate allocation and `.shift()` overhead.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(mn \cdot \min(k, m + n))$ | Each cell is enqueued only when `nrem` strictly increases, at most $\min(k, m+n)$ times. |
| **Space Complexity** | $O(mn \cdot \min(k, m + n))$ | Typed BFS queues and `maxRem` array. |
| **Recursion Depth** | $O(1)$ | Fully iterative BFS. |

---

## 4. Edge Cases & Boundary Conditions
- **$1 \times 1$ grid:** Handled before BFS; returns `0`.
- **$k \ge m + n - 3$:** Direct Manhattan answer `m + n - 2`.
- **Unreachable target:** Queue exhausts and returns `-1`.
