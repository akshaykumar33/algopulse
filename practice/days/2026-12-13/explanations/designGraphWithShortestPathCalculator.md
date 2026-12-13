# Design Graph With Shortest Path Calculator (LeetCode LC-2642)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2642](https://leetcode.com/problems/design-graph-with-shortest-path-calculator/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, graph, shortest-path, floyd-warshall
- **Solution File:** `designGraphWithShortestPathCalculator.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Incremental Floyd-Warshall:** Since $n \le 100$ and at most $100$ `addEdge` calls occur, maintaining an all-pairs shortest path matrix `dist[n][n]` is optimal.
2. **Constructor ($O(n^3)$):** Initialize `dist[i][i] = 0`, load initial edges, and run standard Floyd-Warshall ($10^6$ ops max).
3. **`addEdge([u, v, w])` ($O(n^2)$):** If $w \ge \text{dist}[u][v]$, skip immediately. Otherwise any improved path from $i$ to $j$ using $(u, v)$ has cost $\text{dist}[i][u] + w + \text{dist}[v][j]$.
4. **`shortestPath(node1, node2)` ($O(1)$):** Direct lookup, returning `-1` if $\text{dist}[node1][node2] \ge \text{INF}$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Constructor** | $O(n^3)$ | Single Floyd-Warshall pass over $n \le 100$ vertices. |
| **`addEdge`** | $O(n^2)$ | Relax all pairs $(i, j)$ through the newly added edge $(u, v)$. |
| **`shortestPath`** | $O(1)$ | Direct matrix lookup. |
| **Space Complexity** | $O(n^2)$ | $n \times n$ `Float64Array` distance table. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$, empty `edges`:** `shortestPath(0, 0)` returns `0`.
- **Unreachable target:** Guarded via `INF = 1e15`; returns `-1`.
- **Large edge weights ($10^6$):** Max path cost $\le 100 \times 10^6 = 10^8$, well within `Float64Array` / `INF = 1e15`.
