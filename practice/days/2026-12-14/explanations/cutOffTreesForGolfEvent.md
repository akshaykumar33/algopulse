# Cut Off Trees for Golf Event (LeetCode LC-675)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-675](https://leetcode.com/problems/cut-off-trees-for-golf-event/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `cutOffTreesForGolfEvent.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Tree heights are distinct, so the order in which trees (`forest[r][c] > 1`) must be cut is uniquely determined by sorting them in ascending order of height.
- Starting from `(0, 0)` (returning `-1` immediately if `forest[0][0] === 0`), run shortest-path BFS between consecutive target cells `(sr, sc) -> (tr, tc)`.
- Reuse flat `Int32Array` queue, distance, and timestamped `vis` buffers across all BFS calls to avoid allocations and `.shift()` overhead.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O((m \cdot n)^2)$ | At most $m \cdot n$ trees, each requiring one $O(m \cdot n)$ grid BFS ($m, n \le 50$). |
| **Space Complexity** | $O(m \cdot n)$ | Flat `Int32Array` buffers plus list of trees. |
| **Numeric Range** | $\le 10^9$ | Tree heights only used for comparison/sorting; step counts $\le (m \cdot n)^2 \approx 6.25 \cdot 10^6$. |

---

## 4. Edge Cases
- **Blocked origin `forest[0][0] === 0`:** Cannot move or cut; return `-1`.
- **Tree at `(0, 0)`:** First BFS distance is `0`, handled naturally before moving to the next tree.
- **Unreachable tree:** If any BFS returns `-1`, immediately return `-1`.
