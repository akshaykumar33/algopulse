# [1324E — Sleeping Schedule](https://codeforces.com/problemset/problem/1324/E)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** dp, implementation

## 1. Intuition & Core Invariant
Only the current hour modulo $h$ matters for future sleep times. Let $dp[t]$ be the maximum number of good sleeps achievable after processing the current prefix of sleeps while ending at hour $t \in [0, h - 1]$.

## 2. Algorithm Walkthrough
1. Initialize `dp[0] = 0` and all other `dp[t] = -1` (unreachable).
2. For each $a_i$, create `ndp` filled with `-1`.
3. For every reachable hour $t$ (`dp[t] !== -1`), transition to:
   - $t_1 = (t + a_i) \bmod h$ with gain $[l \le t_1 \le r]$.
   - $t_2 = (t + a_i - 1) \bmod h$ with gain $[l \le t_2 \le r]$.
4. Swap `dp` and `ndp`. The answer is $\max_{0 \le t < h} dp[t]$.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n \cdot h)$.
- **Space Complexity:** $O(h)$ via rolling 1D `Int32Array`.
- **Edge Cases:** $l = 0$, $a_i = 1$ (so $a_i - 1 = 0$, staying at hour $t$), wrap-around past $h - 1$.

## 4. Reference Solution
See `solutions/sleepingSchedule.js`.
