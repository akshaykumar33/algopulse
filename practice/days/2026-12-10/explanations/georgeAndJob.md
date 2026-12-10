# [467C — George and Job](https://codeforces.com/problemset/problem/467/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** dp, implementation

## 1. Intuition & Core Invariant
Every chosen pair $[l_i, r_i]$ has fixed length $m$, so its sum is `w[r] = pref[r] - pref[r - m]`. Let $dp[j][i]$ be the maximum sum of $j$ non-overlapping intervals of length $m$ within the first $i$ elements: either skip index $i$ ($dp[j][i - 1]$) or end the $j$-th interval at $i$ ($dp[j - 1][i - m] + w[i]$).

## 2. Algorithm Walkthrough
1. Compute prefix sums `pref[0..n]` and window sums `w[m..n]` in `Float64Array` (values up to $5 \cdot 10^{12}$).
2. Maintain rolling 1D DP rows `prev` and `cur` of size $n + 1$.
3. For $j = 1 \dots k$: set `cur[j * m - 1] = 0`, then for $i = j \cdot m \dots n$ compute `cur[i] = max(cur[i - 1], prev[i - m] + w[i])`, and swap rows.
4. Output `prev[n]`.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n \cdot k)$ (since $m \cdot k \le n$, inner loop starts at $j \cdot m$, at most $n^2 / 2$ total ops).
- **Space Complexity:** $O(n)$.
- **Edge Cases:** $m = 1, k = n = 5000$ with $p_i = 10^9$ gives sum $5 \cdot 10^{12}$, which overflows `Int32Array` so `Float64Array` is mandatory.

## 4. Reference Solution
See `solutions/georgeAndJob.js`.
