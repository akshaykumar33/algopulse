# [1144F — Graph Without Long Directed Paths](https://codeforces.com/problemset/problem/1144/F)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** dfs and similar, graphs

## 1. Intuition & Core Invariant
Avoiding any directed path of length $\ge 2$ means no vertex may have both an incoming and an outgoing edge. Equivalently, every vertex must act purely as a source (color `0`) or purely as a sink (color `1`), with all edges directed from color `0` to color `1`. Such an orientation exists if and only if the underlying undirected graph is **bipartite**.

## 2. Algorithm Walkthrough
1. Build an undirected adjacency list using flat arrays (`head`, `to`, `nxt`) and record the first endpoint `eu[i]` of each input edge.
2. Run **iterative BFS** from vertex `1` to assign a 2-coloring `color[u] in {0, 1}`.
3. If any edge connects two vertices of the same color, output `NO`.
4. Otherwise output `YES`, and for edge `i`, output `'0'` if `color[eu[i]] === 0` (directed $u_i \to v_i$) or `'1'` (directed $v_i \to u_i$).

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n + m)$.
- **Space Complexity:** $O(n + m)$.
- **Edge Cases:** Odd cycles (impossible $\implies$ `NO`), trees and bipartite graphs up to $n = m = 2 \cdot 10^5$ (iterative BFS avoids call-stack overflow).

## 4. Reference Solution
See `solutions/graphWithoutLongDirectedPaths.js`.
