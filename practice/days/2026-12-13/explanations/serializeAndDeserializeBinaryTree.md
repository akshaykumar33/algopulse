# Serialize and Deserialize Binary Tree (LeetCode LC-297)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-297](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `serializeAndDeserializeBinaryTree.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Encode the binary tree iteratively using breadth-first traversal (level order) with a queue and index pointer `head` (no `.shift()`).
- Record node values as integers and null children as `"#"`, trimming trailing `"#"` markers before joining with `","`.
- Deserialization mirrors the exact level-order queue scan, creating left and right `TreeNode` children sequentially whenever the token is not `"#"`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n)$ | Every node and null slot is visited once during both serialize and deserialize. |
| **Space Complexity** | $O(n)$ | Queue and token array hold at most $O(n)$ entries. |
| **Recursion Depth** | $O(1)$ | Iterative BFS avoids call-stack overflow on skewed $10^4$-node chains. |

---

## 4. Edge Cases
- **Empty tree (`null`):** Serializes to `""` and deserializes back to `null`.
- **Node value `0` or negative values:** Explicitly checks `!data` only on empty string (`"0"` is truthy), preserving `0` and `[-1000, 1000]`.
- **Skewed $10^4$-node tree:** Fully iterative queue handles deep trees without stack overflow.
