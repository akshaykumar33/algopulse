# [1176E — Cover it!](https://codeforces.com/problemset/problem/1176/E)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** dfs and similar, dsu, graphs, shortest paths, trees

## 1. Intuition & Core Invariant
Consider a BFS tree rooted at vertex `1` in a connected graph with $n \ge 2$ vertices, and partition vertices by distance parity (`color[u] = dist[u] % 2`). Every vertex of odd distance has a parent of even distance, and every vertex of even distance either has an odd-distance parent or (for root `1`, since $n \ge 2$) at least one odd-distance neighbor. Thus **both** parity classes are valid dominating sets, and the smaller one has size at most $\lfloor n / 2 \rfloor$.

## 2. Algorithm Walkthrough
1. Build the undirected adjacency list with flat CSR arrays (`head`, `to`, `nxt`) sized per query.
2. Run **iterative BFS** from vertex `1`, assigning `color[v] = color[u] ^ 1` and pushing vertices into `c0` or `c1`.
3. Output the smaller of `c0` and `c1`.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n + m)$ per query, $O(\sum (n + m))$ overall.
- **Space Complexity:** $O(n + m)$ per query.
- **Edge Cases:** $n = 2$; dense graphs vs trees; iterative BFS avoids stack overflow up to $n = 2 \cdot 10^5$.

## 4. Reference Solution
See `solutions/coverIt.js`.
