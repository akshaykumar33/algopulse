# Minimum Time to Visit a Cell In a Grid (LeetCode LC-2577)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2577](https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumTimeToVisitACellInAGrid.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- At $t = 0$, if both neighbors `(0, 1)` and `(1, 0)` exceed `1`, no first move is possible, so return `-1`.
- Otherwise, we can bounce back and forth between two reachable adjacent cells to increase time in steps of `2`.
- Moving from cell $u$ at time $t$ to neighbor $v$ takes `t + 1` if `grid[v] <= t + 1`; otherwise we must arrive at the smallest valid time $\ge \text{grid}[v]$ having the same parity as `t + 1`, namely `grid[v] + ((grid[v] - t - 1) & 1)`.
- Run Dijkstra with a flat `Int32Array` binary min-heap from `(0, 0)` to `(m - 1, n - 1)`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(m n \log(m n))$ | Standard Dijkstra over $m \cdot n \le 10^5$ grid cells. |
| **Space Complexity** | $O(m n)$ | Flat `dist`, `hDist`, and `hPos` `Int32Array`s. |
| **Numeric Range** | $\le 2 \cdot 10^5$ | Max arrival time $\le \max(\text{grid}) + m \cdot n$ fits in `Int32Array`. |

---

## 4. Edge Cases
- **Blocked start (`grid[0][1] > 1 && grid[1][0] > 1`):** Handled immediately before running Dijkstra.
- **Parity mismatch:** Waiting by bouncing adds multiples of 2 seconds, ensuring arrival time parity always matches `(r + c) & 1`.
