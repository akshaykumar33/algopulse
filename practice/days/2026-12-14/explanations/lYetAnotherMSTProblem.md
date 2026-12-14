# L - Yet Another MST Problem (CodeChef CC-MST)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MST](https://www.codechef.com/problems/MST)
- **Difficulty / Rating:** 2350
- **Solution File:** `lYetAnotherMSTProblem.js`

## 2. Core Intuition
Run a multi-source BFS simultaneously from all marked nodes $X$, recording for every vertex $v$ its shortest distance `dist[v]` to $X$ and its nearest marked source `src[v]`. Every original edge $(u, v)$ with `src[u] !== src[v]` induces a candidate edge `(src[u], src[v])` of weight `dist[u] + 1 + dist[v]`. For any cut of $X$, a shortest path between its closest pair across the cut must contain an edge crossing `src` sets with total weight equal to that shortest distance. Bucket-sorting candidate edges by weight ($1 \dots 2N$) and running Kruskal via DSU yields the exact MST weight of $H$.

## 3. Complexity
- **Time:** $O(N + M)$ per test case.
- **Space:** $O(N + M)$.
