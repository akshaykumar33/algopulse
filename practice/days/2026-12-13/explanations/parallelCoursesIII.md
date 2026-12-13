# Parallel Courses III (LeetCode LC-2050)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2050](https://leetcode.com/problems/parallel-courses-iii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, graph, topological-sort, dp
- **Solution File:** `parallelCoursesIII.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **DAG Longest Weighted Path:** Because any number of courses can be taken concurrently once prerequisites finish, the earliest finish time of course $v$ is:
   $$\text{dp}[v] = \text{time}[v] + \max_{(u \to v) \in E} \text{dp}[u]$$
   with $\text{dp}[v] = \text{time}[v]$ when $v$ has zero prerequisites.
2. **Topological Order (Kahn's Algorithm):** Processing nodes in zero in-degree order using a flat `Int32Array` queue with a `head++` index pointer guarantees every prerequisite $u$ has finalized $\text{dp}[u]$ before $v$ is dequeued.
3. **Global Minimum Time:** The minimum number of months to finish all courses is $\max_{0 \le i < n} \text{dp}[i]$.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n + m)$ | Each node and directed edge is processed once in Kahn's topological sort. |
| **Space Complexity** | $O(n + m)$ | Adjacency lists, `indeg` (`Int32Array`), `dp` (`Float64Array`), and queue. |
| **Recursion Depth** | $O(1)$ | Iterative BFS queue avoids call-stack overflow up to $n = 5 \cdot 10^4$. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$, empty `relations`:** Returns `time[0]`.
- **Disconnected components / parallel chains:** Every zero-indegree node starts at month 0; answer is max over all sinks.
- **Maximum chain ($n = 5 \cdot 10^4, \text{time}[i] = 10^4$):** Max answer is $5 \cdot 10^8$, safely stored in `Float64Array` / plain JS numbers.
