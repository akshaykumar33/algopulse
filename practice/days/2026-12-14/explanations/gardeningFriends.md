# Gardening Friends (Codeforces 1822F)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1822F](https://codeforces.com/problemset/problem/1822/F)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, dfs and similar, dp, graphs, trees
- **Solution File:** `gardeningFriends.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Moving the root to vertex $u$ requires $\text{dist}(1, u)$ operations of cost $c$, and gives tree cost $k \cdot \max_v \text{dist}(u, v)$.
- In any tree, the eccentricity $\max_v \text{dist}(u, v)$ equals $\max(\text{dist}(u, A), \text{dist}(u, B))$ where $(A, B)$ is a diameter of the tree.
- Three iterative BFS traversals (from $1$ to find diameter endpoint $A$, from $A$ to find $B$, and from $B$) compute all required distances in linear time.

## 3. Complexity
- **Time Complexity:** $O(n)$ per testcase
- **Space Complexity:** $O(n)$
