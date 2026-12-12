# [1209D — Cow and Snacks](https://codeforces.com/problemset/problem/1209/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** dfs and similar, dsu, graphs

## 1. Intuition & Core Invariant
Model the $n$ snack flavors as vertices and the $k$ guests as undirected edges $(x_i, y_i)$.
In any connected component of size $s$, the first happy guest consumes $2$ snacks and every subsequent happy guest consumes at least $1$ remaining snack, so at most $s - 1$ guests in that component can be satisfied. Conversely, ordering the $s - 1$ edges of any spanning tree in BFS order from a root guarantees all $s - 1$ tree-edge guests find at least one favorite snack remaining.
Summing across $C$ connected components, at most $n - C$ guests can be satisfied, so the minimum number of sad guests is $k - (n - C)$.

## 2. Algorithm Walkthrough
1. Initialize an iterative Disjoint Set Union (DSU) over $n$ vertices with $C = n$ components.
2. Process each guest edge $(x_i, y_i)$; whenever `find(x_i) !== find(y_i)`, union them and decrement $C$.
3. Print $k - (n - C)$.

## 3. Complexity
- **Time Complexity:** $O(n + k \alpha(n))$.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See [cowAndSnacks.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/cowAndSnacks.js).
