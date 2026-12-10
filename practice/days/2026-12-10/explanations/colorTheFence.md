# [349B — Color the Fence](https://codeforces.com/problemset/problem/349/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** data structures, dp, greedy, implementation

## 1. Intuition & Core Invariant
A positive decimal number with more digits is always strictly larger than one with fewer digits. Hence we first maximize the digit length `len = floor(v / minCost)` using the cheapest digit `minD` (breaking cost ties in favor of the largest digit). With the leftover paint `rem = v - len * minCost`, we greedily upgrade digits from left to right (most significant position first) to the largest digit `d > minD` that fits within `rem`.

## 2. Algorithm Walkthrough
1. Scan $a_1 \dots a_9$ to find `minCost` and the largest digit `minD` achieving `minCost`.
2. Compute `len = Math.floor(v / minCost)`. If `len === 0`, output `-1`.
3. Set `rem = v - len * minCost` and fill `len` positions left to right:
   - Try $d = 9$ down to `minD + 1`; for the first $d$ with $a_d - \text{minCost} \le \text{rem}$, choose $d$ and subtract $a_d - \text{minCost}$ from `rem`.
   - If none fits, place `minD`.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(v / \min a_d)$.
- **Space Complexity:** $O(v / \min a_d)$.
- **Edge Cases:** $v = 0$ or $v < \min a_d$ outputs `-1`; ties in `minCost` must pick the largest digit `minD` so no redundant upgrades are needed.

## 4. Reference Solution
See `solutions/colorTheFence.js`.
