# Add Edges to Make Degrees of All Nodes Even (LeetCode LC-2508)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2508](https://leetcode.com/problems/add-edges-to-make-degrees-of-all-nodes-even/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `addEdgesToMakeDegreesOfAllNodesEven.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Each added edge flips the degree parity of 2 distinct nodes, so at most 4 odd-degree nodes can be fixed using at most 2 edges (and the count of odd-degree nodes is always even).
- Record neighbor `Set`s only for the $\le 4$ odd-degree nodes in a single pass over `edges`:
  - `0` odd nodes: immediately `true`.
  - `2` odd nodes `(a, b)`: `true` if edge `(a, b)` is absent (1 edge), or if there exists any third node `c` adjacent to neither `a` nor `b` (add `(a, c)` and `(b, c)`).
  - `4` odd nodes `(a, b, c, d)`: `true` if any of the 3 disjoint pairings has both edges currently absent.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n + E)$ | Degree count, odd-node adjacency build, and at most one scan of $1 \dots n$. |
| **Space Complexity** | $O(n + E)$ | `deg` array plus neighbor `Set`s stored only for at most 4 odd nodes. |
| **Numeric Range** | $\le 10^5$ | Node indices and degrees fit in `Int32Array`. |

---

## 4. Edge Cases
- **0 odd nodes / > 4 odd nodes:** Handled in $O(n)$ immediately.
- **2 odd nodes already connected:** Must check all $c \notin \{a, b\}$ to see whether a common non-neighbor exists for a 2-edge bridge.
- **4 odd nodes:** Cannot involve any 5th even node; checking all 3 pairings is exhaustive.
