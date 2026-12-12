# Igor In the Museum (Codeforces 598D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [598D](https://codeforces.com/problemset/problem/598/D)
- **Difficulty / Rating:** 1700
- **Tags:** dfs and similar, graphs, shortest paths
- **Solution File:** `igorInTheMuseum.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Connected Component Invariance:** Igor can visit every `.` cell in the connected component containing his starting cell, so every starting cell in the same component sees the exact same set of pictures.
2. **Perimeter Count:** Every edge separating an empty cell `.` in the component from an adjacent `*` cell holds one distinct picture.
3. **Lazy Iterative BFS:** Run an iterative queue-based BFS whenever a query falls in an unvisited cell, assign a component ID `cid` to all cells in that component, record the wall count `ans[cid]`, and answer future queries in that component in $O(1)$.

---

## 4. Edge Cases & Boundary Conditions
- **Grid up to $1000 \times 1000$:** Iterative BFS with preallocated `Int32Array(n * m)` queue avoids recursion stack overflow.
- **Repeated queries in the same component:** Cached via `comp[idx]` in $O(1)$.
- **1-based query coordinates:** Converted to 0-based `x - 1, y - 1`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(nm + k)$ | Each cell enters the BFS queue at most once; each query takes $O(1)$ after component discovery. |
| **Space Complexity** | $O(nm + k)$ | Component ID array, BFS queue, and output array. |
