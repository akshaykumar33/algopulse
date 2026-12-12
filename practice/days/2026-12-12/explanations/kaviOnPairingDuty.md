# [1528B — Kavi on Pairing Duty](https://codeforces.com/problemset/problem/1528/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** combinatorics, dp, math

## 1. Intuition & Core Invariant
In any good pairing of $2n$ points, look at the outermost segments:
- Either all segments have the exact same length $L$, which tiles $[1, 2n]$ into blocks of $L$ segments of length $L$ iff $L \mid n$ (contributing $d(n)$, the number of divisors of $n$);
- Or the outermost layer consists of $k \in [1, n - 1]$ segments `(1, 2n-k+1), ..., (k, 2n)` of equal length $2n - k > n$, enclosing all remaining $2(n - k)$ points in $[k + 1, 2n - k]$ cleanly, contributing `dp[n - k]`.
Thus $\text{dp}[n] = d(n) + \sum_{i=1}^{n-1} \text{dp}[i]$.

## 2. Algorithm Walkthrough
1. Precompute divisor counts `divs[1..n]` in $O(n \log n)$ using harmonic multiples.
2. Maintain prefix sum `pref` of `dp[1..i-1]` and compute `dp[i] = (pref + divs[i]) mod 998244353`.

## 3. Complexity
- **Time Complexity:** $O(n \log n)$.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See `solutions/kaviOnPairingDuty.js`.
