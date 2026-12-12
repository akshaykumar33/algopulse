# Recover a Tree From Preorder Traversal (LeetCode LC-1028)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1028](https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `recoverATreeFromPreorderTraversal.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Maintain an active ancestor stack whose length at the moment of attaching a depth-`d` node equals `d`.
2. Pop until `stack.length === d`, attach the new `TreeNode` to `left` if empty else `right`, and push it onto the stack.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(L)$ |
| **Space Complexity** | $O(H)$ |

---

## 4. Edge Cases & Boundary Conditions
- Multi-digit node values up to `10^9`.
- Single-node traversal with no dashes.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/recoverATreeFromPreorderTraversal.js
```
