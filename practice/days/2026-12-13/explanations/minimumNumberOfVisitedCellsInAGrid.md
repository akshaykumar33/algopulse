# Minimum Number of Visited Cells in a Grid (LeetCode LC-2617)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2617](https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, bfs, union-find
- **Solution File:** `minimumNumberOfVisitedCellsInAGrid.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Unweighted Shortest Path via BFS:** Each jump counts as `+1` cell, so BFS from `(0, 0)` finds the minimum cells visited on first arrival at `(m - 1, n - 1)`.
2. **Amortized $O(mn)$ Edge Skipping with DSU:** Naively scanning all $k \le \text{grid}[r][c]$ neighbors takes $O(mn(m+n))$. Instead, maintain per-row `nextCol` and per-column `nextRow` Disjoint Set Unions (flattened into `Int32Array`s with iterative path compression) pointing to the next unvisited index $\ge x$.
3. **Single Visit Guarantee:** As soon as any cell `(r, c)` is enqueued, it is immediately linked out in *both* `nextCol[r]` and `nextRow[c]`, ensuring each cell is enqueued and scanned at most once.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(mn \cdot \alpha(mn))$ | Each cell is visited once and skipped in amortized $O(\alpha)$ thereafter. |
| **Space Complexity** | $O(mn)$ | Flat `Int32Array` DSU tables and BFS queues (`head++` pointer). |
| **Recursion Depth** | $O(1)$ | Iterative DSU path compression and BFS. |

---

## 4. Edge Cases & Boundary Conditions
- **$1 \times 1$ grid:** Start equals target; returns `1` immediately.
- **Zero step (`grid[r][c] === 0`):** Cannot jump further from `(r, c)`.
- **Tall or wide strips ($1 \times 10^5$ or $10^5 \times 1$):** Handled with flat 1D typed arrays avoiding per-row/col object overhead.
