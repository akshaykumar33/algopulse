# Longest Cycle in a Graph (LeetCode LC-2360)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2360](https://leetcode.com/problems/longest-cycle-in-a-graph/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `longestCycleInAGraph.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Each node has out-degree at most $1$ (functional graph), so every connected component contains at most one directed cycle and every walk has a unique successor.
2. Walking iteratively with a monotonically increasing global timestamp `vis[u]` distinguishes nodes visited in the current walk (`vis[cur] >= start`) from nodes visited in earlier walks (`vis[cur] < start`).
3. When hitting a node with `vis[cur] >= start`, the exact cycle length is `time - vis[cur]`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(N)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- DAG / forest with no cycles (`edges = [2, -1, 3, 1]` -> `-1`).
- Rho-shaped component (tail leading into a cycle) where the tail nodes must not be counted in the cycle length.
- Long single cycle of length $N = 10^5$ (iterative traversal prevents stack overflow).

---

## 5. Implementation Reference
- Solution: [`longestCycleInAGraph.js`](../solutions/longestCycleInAGraph.js)
- Tests: [`longestCycleInAGraph.json`](../tests/longestCycleInAGraph.json)
