# [1969C — Minimizing the Sum](https://codeforces.com/problemset/problem/1969/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** dp, implementation

## 1. Intuition & Core Invariant
Any sequence of at most $k$ neighbor-copy operations partitions the array into contiguous blocks $[i, i + \text{len} - 1]$ where all $\text{len}$ elements take the block's minimum value at a cost of $\text{len} - 1$ operations. Since $k \le 10$, each block has length at most $11$.

## 2. Algorithm Walkthrough
1. Define `dp[i][j]` as the minimum sum for prefix `0..i-1` using `j` operations (`0 <= j <= k`), stored in a 12-row rolling `Float64Array` buffer.
2. From state `(i, j)`, try extending a block of length `len` from `1` to `min(k + 1, n - i)`, tracking the running minimum `mn` in `[i, i + len - 1]`.
3. Relax `dp[i + len][j + len - 1]` with `dp[i][j] + len * mn` when `j + len - 1 <= k`.
4. Output $\min_{0 \le j \le k} \text{dp}[n][j]$.

## 3. Complexity
- **Time Complexity:** $O(n k^2)$ per test case ($k \le 10$).
- **Space Complexity:** $O(n + k^2)$ (rolling DP table of size $12 \times 11$).

## 4. Reference Solution
See `solutions/minimizingTheSum.js`.
