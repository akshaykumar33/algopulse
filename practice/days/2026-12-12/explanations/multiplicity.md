# [1061C — Multiplicity](https://codeforces.com/problemset/problem/1061/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** data structures, dp, implementation, math, number theory

## 1. Intuition & Core Invariant
Let `dp[j]` be the number of good subsequences of length $j$ formed from the processed prefix, with `dp[0] = 1`.
When processing $a_i$, we can append $a_i$ as the $d$-th element of a good subsequence for any divisor $d \mid a_i$ with $d \le n$. Updating `dp[d] += dp[d - 1]` in strictly **decreasing** order of $d$ avoids double-counting $a_i$ within the same step.

## 2. Algorithm Walkthrough
1. Precompute smallest prime factor `spf[1..maxA]` using a sieve.
2. For each element $a_i$:
   - Factorize $a_i$ via `spf` and generate all divisors $\le n$.
   - Sort divisors descending and update `dp[d] = (dp[d] + dp[d - 1]) mod MOD`.
3. Output $\sum_{j=1}^n \text{dp}[j] \pmod{10^9 + 7}$.

## 3. Complexity
- **Time Complexity:** $O(M \log \log M + n \cdot d_{\max} \log d_{\max})$ where $M = \max a_i \le 10^6$ and $d_{\max} \le 240$.
- **Space Complexity:** $O(M + n)$.

## 4. Reference Solution
See `solutions/multiplicity.js`.
