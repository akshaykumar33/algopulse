# Shortest Path Visiting All Nodes (LeetCode LC-847)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-847](https://leetcode.com/problems/shortest-path-visiting-all-nodes/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `shortestPathVisitingAllNodes.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Model each search state as `(mask, u)` where `mask` is the $n$-bit set of visited nodes ($n \le 12$) and `u` is the current node, packed into one integer `(mask << 4) | u`.
- Run a multi-source level-order BFS seeded with `((1 << i) << 4) | i` for all $0 \le i < n$ using an index pointer `head` (no `.shift()`).
- The first transition that reaches `fullMask = (1 << n) - 1` gives the minimum edge count.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n^2 \cdot 2^n)$ | At most $n \cdot 2^n$ states, each scanning up to $n - 1$ neighbors ($n \le 12$). |
| **Space Complexity** | $O(n \cdot 2^n)$ | `Uint8Array` visited table of size $16 \cdot 2^n$ and BFS queue. |
| **Numeric Range** | $\le 2^{16}$ | Packed state integer fits in 16 bits. |

---

## 4. Edge Cases
- **Single node (`n = 1`):** Returns `0` immediately before starting BFS.
- **Star or cycle graphs requiring node revisits:** State `(mask, u)` allows revisiting nodes while preventing infinite loops on identical `(mask, u)`.
