# Subtree Sum (CodeChef CC-STSUM)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-STSUM](https://www.codechef.com/problems/STSUM)
- **Difficulty / Rating:** 1450
- **Solution File:** `subtreeSum.js`

## 2. Core Intuition
Root the tree at node $1$ via an iterative BFS to establish parent pointers and a topological order. Initialize `sub[u] = u` for every node, then iterate the BFS order in reverse from leaves up to the root, accumulating `sub[parent[u]] += sub[u]`. Using `Float64Array` safely represents sums up to $N(N+1)/2 \approx 5 \cdot 10^9$ without recursion stack overflow.

## 3. Complexity
- **Time:** $O(N)$.
- **Space:** $O(N)$.
