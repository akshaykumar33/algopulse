# Redundant Connection II (LeetCode LC-685)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-685](https://leetcode.com/problems/redundant-connection-ii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `redundantConnectionII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Adding one directed edge to a rooted tree produces either:
  1. A node with in-degree 2 (two candidate incoming edges `cand1` and `cand2`, where `cand2` appears later), or
  2. No node with in-degree 2 (the extra edge points to the root, creating a directed cycle).
- Run Disjoint Set Union (DSU) over all edges while skipping `cand2` if it exists.
- If no cycle occurs, removing `cand2` yields a valid rooted tree so return `cand2`; if a cycle occurs, return `cand1` (when `cand1` exists) or the cycle-closing edge `e`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n \alpha(n))$ | Single pass to detect in-degree 2 plus one DSU pass over $n$ edges. |
| **Space Complexity** | $O(n)$ | `inParent` and DSU `parent` `Int32Array(n + 1)`. |
| **Numeric Range** | $\le 1000$ | Node labels $1 \dots n$ fit in 32-bit integers. |

---

## 4. Edge Cases
- **Both in-degree 2 and cycle:** Skipping `cand2` still leaves the cycle containing `cand1`, forcing `cand1` to be returned even when `cand2` appears later.
- **Root receives extra edge:** Every node has in-degree 1, so DSU returns the last edge closing the cycle.
