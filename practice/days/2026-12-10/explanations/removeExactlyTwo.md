# Remove Exactly Two (Codeforces 2063C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [2063C](https://codeforces.com/problemset/problem/2063/C)
- **Difficulty / Rating:** 1600
- **Tags:** brute force, data structures, dfs and similar, dp, graphs, greedy, sortings, trees
- **Solution File:** `removeExactlyTwo.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
Removing a vertex $v$ from a forest splits the component containing $v$ into $\deg(v)$ smaller components (or $0$ if $\deg(v) = 0$, i.e., an isolated vertex), increasing the total component count by $\deg(v) - 1$.
1. **Non-adjacent pair $(u, v)$:** Removing $u$ leaves $v$ with degree $\deg(v)$ intact, so total components $= 1 + (\deg(u) - 1) + (\deg(v) - 1) = \deg(u) + \deg(v) - 1$.
2. **Adjacent pair $(u, v)$:** Removing $u$ deletes the edge $(u, v)$, lowering $v$'s remaining degree by $1$, so total components $= \deg(u) + \deg(v) - 2$.
3. **Linear-time evaluation:** Check all $n - 1$ edges for the adjacent case. For the non-adjacent case, sort vertices by degree descending (via counting sort) into `order`. For each $u$, mark its neighbors and scan `order` from highest degree down, stopping at the very first $v \neq u$ not marked. Since each $u$ skips at most $\deg(u) + 1$ vertices, the total work is $\sum (\deg(u) + 1) = 3n - 2 = O(n)$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n)$ per test, $O(\sum n)$ total | Counting sort by degree + edge scan + amortized $O(\deg(u) + 1)$ scan per vertex. |
| **Space Complexity** | $O(n)$ | Flat CSR adjacency arrays and counting sort buffers. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 2$:** Removing both vertices leaves an empty graph with `0` connected components; adjacent formula gives $1 + 1 - 2 = 0$, non-adjacent scan finds no non-neighbor.
- **Star graph ($n \ge 3$):** Center and any leaf are adjacent, giving $(n - 1) + 1 - 2 = n - 2$ components; any two leaves give $1 + 1 - 1 = 1$.
- **Multi-test isolation:** Flat `Int32Array` allocations sized to `n` avoid per-test GC pressure across $t \le 10^4$.
