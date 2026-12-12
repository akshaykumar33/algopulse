# Binary Tree Cameras (LeetCode LC-968)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-968](https://leetcode.com/problems/binary-tree-cameras/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `binaryTreeCameras.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Post-order greedy DFS assigns 3 states per node: `0` (uncovered), `1` (covered without camera), `2` (has camera).
2. Null children return `1` so leaves never waste cameras; if either child is `0`, place a camera at the parent (`2`), otherwise defer upward (`0`) when both children are `1`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N)$ |
| **Space Complexity** | $O(H)$ |

---

## 4. Edge Cases & Boundary Conditions
- Single-node tree `[0]` returns `1` via the final `dfs(root) === 0` check.
- Skewed chain trees up to `N = 1000`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/binaryTreeCameras.js
```
