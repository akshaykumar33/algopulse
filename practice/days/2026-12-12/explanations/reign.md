# [CC-REIGN — Reign](https://www.codechef.com/problems/REIGN)

**Platform:** CodeChef | **Rating / Difficulty:** 1855 | **Tags:** codechef

## 1. Intuition & Core Invariant
We need two non-empty contiguous subarrays $[S_1, F_1]$ and $[S_2, F_2]$ with $S_2 - F_1 - 1 \ge K$, i.e., $F_1 \le S_2 - K - 1$. Splitting at the gap, the optimal pair maximizes $\text{pref}[i - K - 1] + \text{suff}[i]$ where `pref` and `suff` are prefix/suffix maximum subarray sums.

## 2. Algorithm Walkthrough
1. Run Kadane's algorithm forward to compute `pref[i]` = max non-empty subarray sum in $0..i$.
2. Run Kadane's algorithm backward from $n-1$ down to $k+1$ maintaining running suffix maximum `sBest` and maximizing `pref[i - k - 1] + sBest`.
3. Use `Float64Array` (safe up to $9 \cdot 10^{15}$, while sums reach at most $10^{14}$).

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case.
- **Space Complexity:** $O(N)$.

## 4. Reference Solution
See [reign.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/reign.js).
