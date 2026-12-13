# Maximum Number of K-Divisible Components (LeetCode LC-2872)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2872](https://leetcode.com/problems/maximum-number-of-k-divisible-components/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `maximumNumberOfKDivisibleComponents.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Root the tree at node `0` and build a BFS parent order iteratively (avoiding recursion stack overflow for $n = 3 \cdot 10^4$).
- Process nodes in reverse BFS order (leaves up to root): whenever a node's subtree sum modulo `k` equals `0`, cutting its edge to its parent yields a valid $k$-divisible component without affecting any ancestor's modulo remainder.
- Otherwise, pass `rem[u]` upward into `rem[parent[u]]`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n)$ | Single BFS traversal plus single reverse-order accumulation. |
| **Space Complexity** | $O(n)$ | Adjacency list, `parent`, `order`, and `rem` typed arrays. |
| **Recursion Depth** | $O(1)$ | Iterative BFS order prevents stack overflow on path trees. |

---

## 4. Edge Cases
- **Single node (`n = 1`):** Sum is divisible by `k`, immediately returns `1`.
- **Zero node values / `k = 1`:** Every node satisfies `rem[u] === 0`, splitting into all `n` single-node components.
