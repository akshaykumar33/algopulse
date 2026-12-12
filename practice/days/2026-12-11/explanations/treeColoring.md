# Tree Coloring (CodeChef CC-TREECLR)

- **Platform:** CodeChef ([CC-TREECLR](https://www.codechef.com/problems/TREECLR)) | **Rating:** 1898 | **File:** `treeColoring.js`

## Core Intuition
- Every path of length $\le 2$ having distinct colors means adjacent nodes differ AND any two nodes at distance 2 differ.
- Rooting the tree at node `1`:
  - Root `1` has $C$ color choices, and its `deg[1]` children must all differ from root `1` and from each other: $C(C-1)\cdots(C-\text{deg}[1])$.
  - Every other node $u \ge 2$ already has a fixed color different from its parent's color, and its `deg[u] - 1` children must differ from $u$, from $u$'s parent, and from each other (all other nodes are at distance $\ge 3$): $(C-2)(C-3)\cdots(C-\text{deg}[u])$.
- Hence the answer depends solely on the node degrees `deg[1..N]`, requiring no tree traversal or recursion.

## Complexity
- **Time:** $O(N)$ ($N \le 10^6$).
- **Space:** $O(N)$ for `Int32Array(N + 1)`.

## Edge Cases
- Single test case input (no $T$).
- $N = 1$ returns $C \bmod (10^9 + 7)$; $N \ge 2, C < 2$ returns `0`.
- Product `ans * f` with `ans < 10^9 + 7` and `f <= 10^6` stays $\le 10^{15} < 2^{53}-1$.
