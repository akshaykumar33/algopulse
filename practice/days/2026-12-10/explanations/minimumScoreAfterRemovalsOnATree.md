# Minimum Score After Removals on a Tree (LeetCode LC-2322)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2322](https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumScoreAfterRemovalsOnATree.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Root the tree at node $0$; every removable edge corresponds uniquely to a non-root node $u \in [1, n-1]$ and its parent edge.
2. Using iterative DFS entry/exit timestamps (`tin`, `tout`) and subtree XORs (`subXor`), ancestor checks between two removed edges $(u, v)$ take $O(1)$ time.
3. Depending on whether $u$ is an ancestor of $v$, $v$ is an ancestor of $u$, or their subtrees are disjoint, the three component XORs are derived cleanly from `subXor[u]`, `subXor[v]`, and `subXor[0]`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N^2)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(N)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative Euler tour) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Minimum tree size $n = 3$ (exactly one pair of edges to remove).
- Equal component XORs producing a score of `0`.
- Large node values up to $10^8 < 2^{31}$ handled safely in `Int32Array`.

---

## 5. Implementation Reference
- Solution: [`minimumScoreAfterRemovalsOnATree.js`](../solutions/minimumScoreAfterRemovalsOnATree.js)
- Tests: [`minimumScoreAfterRemovalsOnATree.json`](../tests/minimumScoreAfterRemovalsOnATree.json)
