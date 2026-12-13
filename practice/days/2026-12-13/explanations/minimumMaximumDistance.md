# Minimum Maximum Distance (Codeforces 1881F)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1881F](https://codeforces.com/problemset/problem/1881/F)
- **Difficulty / Rating:** 1700
- **Tags:** dfs and similar, dp, graphs, shortest paths, trees
- **Solution File:** `minimumMaximumDistance.js`

## 2. Core Intuition & Algorithm
The minimum over all vertices $v$ of $\max_{u \in M} dist(v, u)$ equals $\lceil D/2 \rceil$, where $D$ is the tree diameter restricted to marked vertices $M$. Find $D$ via two iterative BFS passes from an arbitrary marked vertex.

## 3. Complexity
- **Time:** $O(n)$ per test case, $O(\sum n)$ total
- **Space:** $O(n)$ (`Int32Array` adjacency list)

## 4. Edge Cases & Numeric Safety
- $k=1$ returns `0`; path graphs of size $2 \cdot 10^5$ require iterative BFS to avoid stack overflow.
