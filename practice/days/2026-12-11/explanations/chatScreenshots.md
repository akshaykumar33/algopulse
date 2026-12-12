# Chat Screenshots (Codeforces 1931F)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1931F](https://codeforces.com/problemset/problem/1931/F)
- **Difficulty / Rating:** 1700
- **Tags:** combinatorics, dfs and similar, graphs
- **Solution File:** `chatScreenshots.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Relative Order Constraints:** Each screenshot places its author $a_{i,0}$ first and leaves the other $n - 1$ participants $a_{i,1}, \dots, a_{i,n-1}$ in their true relative activity order.
2. **DAG Equivalence:** A valid global order exists if and only if the directed constraint graph with edges $a_{i,j} \to a_{i,j+1}$ ($1 \le j \le n - 2$) is acyclic. Any topological ordering of this DAG satisfies every screenshot once the author is moved to the front.
3. **Iterative Kahn's Algorithm:** Build flat CSR edges and verify whether topological sort visits all $n$ vertices.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(nk)$ per testcase | At most $k(n-2)$ edges and $n$ nodes per testcase ($\sum nk \le 2\cdot 10^5$). |
| **Space Complexity** | $O(nk)$ | CSR edge buffers and BFS queue sized per testcase. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$ or $n = 2$:** Zero edges are added, all $n$ integers per row are still consumed from stdin, and output is `YES`.
- **Duplicate edges across screenshots:** Handled naturally by indegree tracking in Kahn's algorithm.
