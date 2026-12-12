# [1406C — Link Cut Centroids](https://codeforces.com/problemset/problem/1406/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** constructive algorithms, dfs and similar, graphs, trees

## 1. Intuition & Core Invariant
A tree has either 1 or 2 centroids.
- If there is 1 centroid, cutting and re-adding the same edge preserves the tree and its unique centroid.
- If there are 2 centroids $c_1, c_2$, they are adjacent, $n$ is even ($\ge 4$), and each side of $(c_1, c_2)$ has size $n/2$. Moving any leaf $L$ from $c_2$'s side to attach directly to $c_1$ reduces $c_2$'s subtree size to $n/2 - 1$ while keeping every component of $c_1$ at size $\le n/2 - 1$, making $c_1$ the unique centroid.

## 2. Algorithm Walkthrough
1. Run an iterative DFS from node 1 to compute topological order and subtree sizes `sub[u]`.
2. Compute $\max(n - \text{sub}[u], \max_{v \in \text{child}(u)} \text{sub}[v])$ for every node and identify the 1 or 2 centroids achieving the minimum.
3. If 1 centroid, print the first edge twice.
4. If 2 centroids $c_1, c_2$, walk from $c_2$ away from $c_1$ until reaching a degree-1 leaf `cur` with neighbor `prev`, cut `(cur, prev)`, and add `(cur, c1)`.

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See `solutions/linkCutCentroids.js`.
