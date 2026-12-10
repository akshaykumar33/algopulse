# Valid BFS? (Codeforces 1037D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1037D](https://codeforces.com/problemset/problem/1037/D)
- **Difficulty / Rating:** 1700
- **Tags:** dfs and similar, graphs, shortest paths, trees
- **Solution File:** `validBFS.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Canonical Neighbor Ordering:** Suppose `a[0..n-1]` is a valid BFS sequence starting from vertex `1`. Record each vertex's target position `pos[a[i]] = i`. Because BFS uses a FIFO queue, when a vertex `u` discovers its unvisited children, they must be pushed in increasing order of `pos` to have any chance of matching `a`.
2. **Deterministic Verification:** Check `a[0] === 1`, sort each vertex's adjacency list `adj[u]` in ascending order of `pos[v]`, and run a standard iterative BFS from `1`. The sequence is valid iff the resulting BFS order equals `a` element-for-element.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n \log n)$ | Sorting adjacency lists across all vertices takes $\sum \deg(u)\log \deg(u) \le 2n \log n$; BFS is $O(n)$. |
| **Space Complexity** | $O(n)$ | Adjacency lists, `pos`, visited array, and flat `Int32Array` queue. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$:** Sequence `[1]` passes immediately (`Yes`).
- **Wrong root (`a[0] !== 1`):** Immediately outputs `No`.
- **Same-depth inversion (`1 2 4 3` when `4` is child of `2`):** BFS pushes `2, 3` before `4`, catching the mismatch.
- **Iterative BFS:** Uses a flat `Int32Array` queue to avoid recursion depth issues on path trees up to $n = 2 \cdot 10^5$.
