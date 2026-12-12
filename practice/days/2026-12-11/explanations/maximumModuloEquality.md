# [2050F — Maximum Modulo Equality](https://codeforces.com/problemset/problem/2050/F)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** data structures, divide and conquer, math, number theory

## 1. Intuition & Core Invariant
Elements $a_l, a_{l+1}, \dots, a_r$ are all congruent modulo $m$ if and only if $m$ divides $|a_{i+1} - a_i|$ for every $l \le i < r$. Therefore, the largest such $m$ is:
$$\gcd(|a_{l+1} - a_l|, \dots, |a_r - a_{r-1}|)$$
When $l = r$ or all elements on $[l, r]$ are equal, this GCD is `0`, which also matches the required output when $m$ can be infinite.

## 2. Algorithm Walkthrough
1. Build an iterative GCD segment tree over adjacent differences `d[i] = |a[i + 1] - a[i]|` for `0 <= i < n - 1`.
2. For each query `[l, r]`, output `0` if `l === r`, otherwise query the GCD on `[l - 1, r - 1)` in the segment tree.

## 3. Complexity
- **Time Complexity:** $O(n + q \log n)$ per test case.
- **Space Complexity:** $O(\max n)$ using reusable typed arrays.

## 4. Reference Solution
See `solutions/maximumModuloEquality.js`.
