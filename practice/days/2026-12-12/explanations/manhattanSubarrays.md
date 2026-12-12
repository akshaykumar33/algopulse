# [1550C — Manhattan Subarrays](https://codeforces.com/problemset/problem/1550/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** brute force, geometry, greedy, implementation

## 1. Intuition & Core Invariant
For three indices $i < j < k$, the $x$-coordinates satisfy $i < j < k$, so $|i - k| = |i - j| + |j - k|$. Therefore $(a_i, i), (a_j, j), (a_k, k)$ form a bad triple if and only if $|a_i - a_k| = |a_i - a_j| + |a_j - a_k|$, i.e., $a_i \le a_j \le a_k$ or $a_i \ge a_j \ge a_k$.
By the Erdős–Szekeres theorem, any sequence of length $\ge 5$ contains either a non-decreasing or a non-increasing subsequence of length $3$, so **no subarray of length $\ge 5$ can be good**.

## 2. Algorithm Walkthrough
1. All subarrays of length $1$ ($n$) and length $2$ ($n - 1$) are always good.
2. Check every subarray of length $3$ for absence of a monotone triple.
3. Check every subarray of length $4$ by verifying all $\binom{4}{3} = 4$ triples are non-monotone.

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case, $O(\sum n)$ total.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See [manhattanSubarrays.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/manhattanSubarrays.js).
