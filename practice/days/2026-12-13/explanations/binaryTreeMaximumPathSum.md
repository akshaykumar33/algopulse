# Binary Tree Maximum Path Sum (LeetCode LC-124)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-124](https://leetcode.com/problems/binary-tree-maximum-path-sum/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms, tree, dp, dfs
- **Solution File:** `binaryTreeMaximumPathSum.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Single-Arm vs. Arch Decomposition:** Every path has a unique highest node (LCA). At node $u$, the best path turning at $u$ is:
   $$\text{arch}(u) = \text{val}(u) + \max(0, \text{gain}(u.\text{left})) + \max(0, \text{gain}(u.\text{right}))$$
   while the maximum downward branch $u$ can offer its parent is:
   $$\text{gain}(u) = \text{val}(u) + \max(0, \text{gain}(u.\text{left}), \text{gain}(u.\text{right}))$$
2. **Stack-Safe Iterative Post-Order:** With up to $3 \cdot 10^4$ nodes, a skewed tree exceeds Node.js's ~10k recursion limit. Collecting preorder nodes in `order` and iterating in reverse (`order.length - 1` down to `0`) processes every child before its parent with $O(1)$ call stack.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N)$ | Each tree node is pushed/popped once and evaluated once in reverse order. |
| **Space Complexity** | $O(N)$ | Stack, reverse-postorder array, and `Map` storing downward gains. |
| **Recursion Depth** | $O(1)$ | Fully iterative traversal prevents stack overflow on $N = 3 \cdot 10^4$ chains. |

---

## 4. Edge Cases & Boundary Conditions
- **All negative node values (e.g. `[-3]`):** Clamping child gains with `Math.max(0, ...)` ensures non-empty path selection; `ans` starts at `-Infinity`.
- **Skewed tree ($N = 3 \cdot 10^4$):** Handled iteratively without stack overflow.
- **Value range:** Max path sum $\le 3 \cdot 10^4 \times 1000 = 3 \cdot 10^7$, well within safe JS numbers.
