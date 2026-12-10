# Solve The Maze (Codeforces 1365D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1365D](https://codeforces.com/problemset/problem/1365/D)
- **Difficulty / Rating:** 1700
- **Tags:** constructive algorithms, dfs and similar, dsu, graphs, greedy, implementation, shortest paths
- **Solution File:** `solveTheMaze.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Zero Good People:** If there are no `'G'` cells, blocking `(n, m)` (guaranteed `.`) prevents all `'B'` cells from escaping, so the answer is always `Yes`.
2. **Mandatory Neighbor Blocking:** Any `.` cell orthogonally adjacent to a `'B'` cell can never be used on an escape path (otherwise that `'B'` could step into it and follow the same path to `(n, m)`). Therefore, turning every `.` adjacent to any `'B'` into `#` is always safe and optimal.
3. **Adjacency Conflict & Reachability Check:** If any `'B'` is adjacent to a `'G'`, it is immediately `No`. Otherwise, after blocking all `.` neighbors of `'B'` (including `(n, m)` if adjacent to `'B'`), run an iterative BFS from `(n - 1, m - 1)` through non-`#` cells: no `'B'` can ever be reached, and the answer is `Yes` iff every `'G'` is reached.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n \cdot m)$ per test | Single grid scan to wall off `'B'` neighbors + one BFS from `(n, m)`. |
| **Space Complexity** | $O(n \cdot m)$ | Flat `Uint8Array` grid/visited buffers and `Int32Array` BFS queue. |

---

## 4. Edge Cases & Boundary Conditions
- **Exit cell `(n, m)` adjacent to `'B'`:** Blocking `(n, m)` makes it `#`, so BFS cannot start and if any `'G'` exists the output is `No`; if no `'G'` exists, the early `totalG === 0` check outputs `Yes`.
- **`1 x 1` grid:** Only cell is `.`, `totalG === 0` -> `Yes`.
