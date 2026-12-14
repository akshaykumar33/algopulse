# Maximum Number of Points from Grid Queries (LeetCode LC-2503)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2503](https://leetcode.com/problems/maximum-number-of-points-from-grid-queries/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `maximumNumberOfPointsFromGridQueries.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- A cell is reachable for query $q$ iff there exists a path from `(0, 0)` along which every cell value is strictly less than $q$.
- Sort query indices in ascending order of `queries[i]` and run a single best-first expansion using a binary min-heap keyed by cell value starting from `(0, 0)`.
- For each query threshold `limit`, pop all heap cells with `val < limit`, increment the reachable count `cnt`, and push their unvisited 4-neighbors.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(m n \log(m n) + k \log k)$ | Each cell enters/leaves the min-heap at most once; queries are sorted once. |
| **Space Complexity** | $O(m n + k)$ | Flat `Int32Array` min-heap, `Uint8Array` visited array, and sorted query indices. |
| **Numeric Range** | $\le 10^6$ | Grid values, query thresholds, and counts fit in 32-bit signed integers. |

---

## 4. Edge Cases
- **Top-left cell $\ge q$:** Heap root is not `< q`, so `cnt` remains `0`.
- **Duplicate or decreasing queries:** Offline sorting handles arbitrary query ordering and stores answers back at original indices.
