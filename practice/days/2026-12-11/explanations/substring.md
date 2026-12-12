# Substring (Codeforces 919D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [919D](https://codeforces.com/problemset/problem/919/D)
- **Difficulty / Rating:** 1700
- **Tags:** dfs and similar, dp, graphs
- **Solution File:** `substring.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Cycle Detection:** Any directed cycle (including self-loops) allows arbitrarily long walks with unbounded letter frequency, so the answer is `-1` whenever the graph is not a DAG.
2. **Iterative Kahn's Topological Sort:** Compute node indegrees and process zero-indegree nodes in a queue. If fewer than $n$ nodes are ordered, a cycle exists.
3. **Per-Character DAG DP:** For each of the 26 letters $c \in [0, 25]$, propagate `dp[v] = max(dp[v], dp[u] + [char(u) == c])` in topological order using a single reusable `Int32Array(n + 1)` to minimize memory footprint.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(26(n + m))$ | Kahn's BFS takes $O(n + m)$, followed by 26 linear passes over the DAG. |
| **Space Complexity** | $O(n + m)$ | Flat CSR graph arrays and one `Int32Array(n + 1)` DP array. |

---

## 4. Edge Cases & Boundary Conditions
- **Self-loops (`x -> x`):** `indeg[x] >= 1` never drops to 0, correctly returning `-1`.
- **Parallel edges (`x -> y` twice):** Indegree counts both edges and relaxes both cleanly.
- **Disconnected components / $m = 0$:** Every vertex with no incoming edges starts at `dp[u] = 0` and updates `ans` with `1`.
