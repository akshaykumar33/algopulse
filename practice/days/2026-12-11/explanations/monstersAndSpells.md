# [1626C — Monsters And Spells](https://codeforces.com/problemset/problem/1626/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, data structures, dp, greedy, implementation, math, two pointers

## 1. Intuition & Core Invariant
Defeating monster $i$ at time $k_i$ with health $h_i$ requires an uninterrupted casting streak covering the interval $[k_i - h_i + 1, k_i]$. Overlapping intervals must be merged into a single streak $[L, R]$ of length $x = R - L + 1$, costing $\frac{x(x+1)}{2}$ mana (computed with `BigInt` since $x \le 10^9$ gives cost up to $\sim 5 \cdot 10^{17}$). Disjoint intervals can be cast separately.

## 2. Algorithm Walkthrough
1. Scan monsters from right to left (`i = n - 1` down to `0`), maintaining the active merged interval `[lStart, rEnd]`.
2. If `k[i] >= lStart`, extend `lStart = min(lStart, k[i] - h[i] + 1)`.
3. Otherwise, add `len * (len + 1) / 2` for `[lStart, rEnd]` to `ans` and start a new active interval `[k[i] - h[i] + 1, k[i]]`.

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See `solutions/monstersAndSpells.js`.
