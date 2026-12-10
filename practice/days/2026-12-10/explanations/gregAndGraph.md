# [295B — Greg and Graph](https://codeforces.com/problemset/problem/295/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** dp, graphs, shortest paths

## 1. Intuition & Core Invariant
Deleting vertices one by one from a dense directed graph is hard to maintain dynamically, whereas **inserting** vertices in reverse order $x_n, x_{n-1}, \dots, x_1$ maps directly to the outer loop of Floyd-Warshall. When vertex $w$ is added as the $k$-th vertex, all shortest paths among all pairs $(i, j)$ that are allowed to use the first $k$ added vertices as intermediates are updated by relaxing $dist[i][j] = \min(dist[i][j], dist[i][w] + dist[w][j])$.

## 2. Algorithm Walkthrough
1. Read the $n \times n$ adjacency matrix into a flat `Int32Array` of size $n^2$.
2. Reverse the deletion sequence $x_1, \dots, x_n$ into `order[0..n-1]`.
3. For each step $k = 0 \dots n-1$, let $w = \text{order}[k]$:
   - Relax $dist[i][j]$ through $w$ for all $0 \le i, j < n$.
   - Sum $dist[u][v]$ over all pairs $(u, v)$ among the $k + 1$ active vertices $\text{order}[0 \dots k]$.
4. Store the sum at `ans[n - 1 - k]` and output `ans` space-separated.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n^3)$ ($\le 1.25 \cdot 10^8$ operations for $n = 500$).
- **Space Complexity:** $O(n^2)$.
- **Edge Cases:** $n = 1$ yields `0`; maximum total sum is $\le 500^2 \cdot (500 \cdot 10^5) = 1.25 \cdot 10^{13} < 2^{53} - 1$, fitting safely in JavaScript `Number` (while individual `dist` values $\le 5 \cdot 10^7$ fit in `Int32Array`).

## 4. Reference Solution
See `solutions/gregAndGraph.js`.
