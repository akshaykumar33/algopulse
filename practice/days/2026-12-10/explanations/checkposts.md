# [427C — Checkposts](https://codeforces.com/problemset/problem/427/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** dfs and similar, graphs, two pointers

## 1. Intuition & Core Invariant
A checkpost at junction $i$ protects junction $j$ if and only if $i$ can reach $j$ and $j$ can reach $i$ — i.e., $i$ and $j$ belong to the same **Strongly Connected Component (SCC)**. Since we must minimize both the total cost and the number of checkposts, we must place **exactly one** checkpost in each SCC, chosen from the vertices achieving the minimum cost in that SCC.

## 2. Algorithm Walkthrough
1. Build the directed graph using flat CSR-style linked arrays (`head`, `to`, `nxt`) for $O(n + m)$ memory and speed.
2. Run **iterative Tarjan's SCC** (using explicit DFS and component stacks to avoid call-stack overflow for $n = 10^5$).
3. For each popped SCC, compute `minC` (minimum vertex cost in the SCC) and `cnt` (number of vertices with cost `minC`).
4. Accumulate `totalCost += minC` and `totalWays = (totalWays * cnt) % 1000000007`.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n + m)$.
- **Space Complexity:** $O(n + m)$.
- **Edge Cases:** $m = 0$ (each vertex is its own SCC); costs equal to $0$ (still counted as one checkpost per SCC); `totalCost` up to $10^{14}$ and `totalWays * cnt` up to $10^{14}$ both stay below $2^{53} - 1$.

## 4. Reference Solution
See `solutions/checkposts.js`.
