# [1462E2 — Close Tuples (hard version)](https://codeforces.com/problemset/problem/1462/E2)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, combinatorics, implementation, math, sortings, two pointers

## 1. Intuition & Core Invariant
Tuple validity depends only on the multiset of chosen elements, so sorting $a$ preserves the answer. Fixing the smallest chosen index $l$ in the sorted array and finding the largest index $r$ with $a_r - a_l \le k$, we must choose $m - 1$ additional indices from $(l, r]$, giving $\binom{r - l}{m - 1}$ tuples uniquely counted by their leftmost index $l$.

## 2. Algorithm Walkthrough
1. Precompute factorials and inverse factorials modulo $10^9 + 7$ up to $2 \cdot 10^5$.
2. Sort $a$ in $O(n)$ via counting sort since $1 \le a_i \le n$.
3. Sweep two pointers `l` and `r` maintaining `a[r] - a[l] <= k`, adding $\binom{r - l}{m - 1}$ whenever `r - l >= m - 1`.

## 3. Complexity
- **Time Complexity:** $O(N_{\max} + \sum n)$.
- **Space Complexity:** $O(N_{\max})$.

## 4. Reference Solution
See `solutions/closeTuplesHardVersion.js`.
