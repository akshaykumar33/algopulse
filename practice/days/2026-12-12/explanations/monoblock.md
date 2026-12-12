# [1715C — Monoblock](https://codeforces.com/problemset/problem/1715/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** combinatorics, data structures, implementation, math

## 1. Intuition & Core Invariant
The awesomeness of subarray $a[l..r]$ equals $1 + \sum_{k=l}^{r-1} [a_k \ne a_{k+1}]$. Summing over all $1 \le l \le r \le n$ separates into each adjacent boundary's independent contribution:
$$\sum_{1 \le l \le r \le n} g(l, r) = \frac{n(n + 1)}{2} + \sum_{k=1}^{n-1} [a_k \ne a_{k+1}] \cdot k(n - k),$$
since boundary $(k, k+1)$ lies inside $k(n - k)$ subarrays. Updating $a_i$ only affects boundaries $(i - 1, i)$ and $(i, i + 1)$.

## 2. Algorithm Walkthrough
1. Compute the initial total `ans` in $O(n)$.
2. For each update `(i, x)`, subtract the old contributions of adjacent boundaries `(i - 1, i)` and `(i, i + 1)`, update `a[i] = x`, add their new contributions, and print `ans`.

## 3. Complexity
- **Time Complexity:** $O(n + m)$.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See [monoblock.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/monoblock.js).
