# Find the Minimum Cost Array Permutation (LeetCode LC-3149)

- **Platform / ID:** LeetCode [LC-3149](https://leetcode.com/problems/find-the-minimum-cost-array-permutation/) (`Hard`)
- **Solution File:** `findTheMinimumCostArrayPermutation.js`

## Core Intuition
The score $\sum_{i=0}^{n-1} |\text{perm}[i] - \text{nums}[\text{perm}[(i+1) \bmod n]]|$ is invariant under cyclic rotations of `perm`. Therefore, any optimal permutation can be rotated to place `0` at index `0`, so the lexicographically smallest optimal permutation always starts with `perm[0] = 0`.

Using suffix bitmask DP, let `dp[mask][last]` be the minimum remaining cycle cost after placing elements in `mask` ending at `last`, closing back to `0` at the full mask (`|last - nums[0]|`). Reconstructing from `(mask = 1, last = 0)` by picking the smallest `nxt` achieving `dp[mask][last]` yields the lexicographically smallest optimal permutation.

## Complexity
- **Time:** $O(n^2 \cdot 2^{n-1})$ ($n \le 14$).
- **Space:** $O(n \cdot 2^n)$ via a flat `Int32Array`.
