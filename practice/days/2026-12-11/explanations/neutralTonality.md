# [1893B — Neutral Tonality](https://codeforces.com/problemset/problem/1893/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** constructive algorithms, greedy, sortings, two pointers

## 1. Intuition & Core Invariant
Clearly $\text{LIS}(c) \ge \text{LIS}(a)$. We can always achieve $\text{LIS}(c) = \text{LIS}(a)$ by sorting $b$ in descending order and greedily inserting each $b_j$ right before the first remaining element $a_i \le b_j$.
- Because $b$ is placed in non-increasing order, at most one element from $b$ can belong to any strictly increasing subsequence.
- Every element $a_k$ placed before $b_j$ satisfies $a_k > b_j$, and the next element $a_i$ (if any) satisfies $a_i \le b_j$, so $b_j$ can never extend an increasing subsequence beyond $\text{LIS}(a)$.

## 2. Algorithm Walkthrough
1. Sort `b` in descending order.
2. Perform a two-pointer merge of `a` and `b`: output `b[ib]` whenever `b[ib] >= a[ia]` (or `a` is exhausted), otherwise output `a[ia]`.

## 3. Complexity
- **Time Complexity:** $O(n + m \log m)$ per test case.
- **Space Complexity:** $O(n + m)$.

## 4. Reference Solution
See `solutions/neutralTonality.js`.
