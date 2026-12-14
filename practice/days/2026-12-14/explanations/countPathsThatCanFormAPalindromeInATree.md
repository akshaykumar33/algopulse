# Count Paths That Can Form a Palindrome in a Tree (LeetCode LC-2791)

- **Platform / ID:** LeetCode [LC-2791](https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/) (`Hard`)
- **Solution File:** `countPathsThatCanFormAPalindromeInATree.js`

## Core Intuition
Characters on a path can be rearranged into a palindrome iff at most one character appears an odd number of times. Let `mask[u]` be the 26-bit parity mask from root `0` to node `u` (computed via iterative BFS using an `Int32Array` adjacency list and queue).

Path `(u, v)` has parity mask `mask[u] ^ mask[v]`, so `(u, v)` is valid iff `mask[u] ^ mask[v]` is `0` or a power of 2 (`1 << b`). Scan nodes once while maintaining a frequency `Map` of previously seen masks and checking `m` plus all 26 single-bit flips `m ^ (1 << b)`.

## Complexity
- **Time:** $O(26 \cdot n)$.
- **Space:** $O(n)$.
