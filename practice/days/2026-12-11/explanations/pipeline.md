# [287B — Pipeline](https://codeforces.com/problemset/problem/287/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, math

## 1. Intuition & Core Invariant
Starting from 1 pipe, attaching an $x$-output splitter adds $x - 1$ net pipes. Available splitters give distinct gains $\{1, 2, \dots, k - 1\}$, and we want the minimum number of splitters summing to $n - 1$.
If the sum of the $c$ largest gains $S(c) = \frac{c(2k - 1 - c)}{2} \ge n - 1$ and $S(c - 1) < n - 1$, then $0 \le S(c) - (n - 1) < k - c$, so we can reduce the smallest chosen gain $k - c$ by $S(c) - (n - 1)$ to hit $n - 1$ exactly with $c$ distinct splitters.

## 2. Algorithm Walkthrough
1. Read `n` and `k` as `BigInt` since $n \le 10^{18}$.
2. If $n = 1$, output `0`. If $n - 1 > k(k - 1)/2$, output `-1`.
3. Binary search on `c` in `[1, k - 1]` for the smallest `c` with `c * (2k - 1 - c) / 2 >= n - 1`.

## 3. Complexity
- **Time Complexity:** $O(\log k)$.
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See `solutions/pipeline.js`.
