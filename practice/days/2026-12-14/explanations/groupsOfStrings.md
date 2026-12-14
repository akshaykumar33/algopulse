# Groups of Strings (LeetCode LC-2157)

- **Platform / ID:** LeetCode [LC-2157](https://leetcode.com/problems/groups-of-strings/) (`Hard`)
- **Solution File:** `groupsOfStrings.js`

## Core Intuition
Encode each word as a 26-bit mask and deduplicate identical masks (counting frequencies) into `M <= n` DSU nodes.

Two distinct masks are connected iff one is obtained by adding/deleting 1 bit, or replacing 1 bit with another. Both cases are captured by iterating each set bit `b` of `mask` and forming `del = mask ^ (1 << b)`:
- Union `id` with `maskId.get(del)` if present (add/delete).
- Union `id` with `delMap.get(del)` if another mask already mapped to `del` (replace).

## Complexity
- **Time:** $O(n \cdot 26)$.
- **Space:** $O(n)$.
