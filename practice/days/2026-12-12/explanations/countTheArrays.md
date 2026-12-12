# [1312D — Count the Arrays](https://codeforces.com/problemset/problem/1312/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** combinatorics, math

## 1. Intuition & Core Invariant
A valid bitonic array of length $n$ with exactly one repeated element has $n - 1$ distinct values from $[1, m]$. Its maximum element must be the unique peak $a_i$ ($2 \le i \le n - 1$, so $n = 2$ gives $0$).
- Choose the $n - 1$ distinct values: $\binom{m}{n - 1}$ ways (the largest is forced to be the peak).
- Choose which of the $n - 2$ non-peak values appears twice (once on the left of the peak, once on the right): $n - 2$ ways.
- Assign each of the remaining $n - 3$ distinct values independently to either the left ascending side or right descending side: $2^{n - 3}$ ways (strict monotonicity fixes the ordering on each side).

## 2. Algorithm Walkthrough
1. If $n = 2$, print `0`.
2. Precompute factorials and inverse factorials modulo $998244353$ using `BigInt` to avoid 53-bit multiplication overflow.
3. Compute $\binom{m}{n - 1} \cdot (n - 2) \cdot 2^{n - 3} \pmod{998244353}$.

## 3. Complexity
- **Time Complexity:** $O(m + \log \text{MOD})$.
- **Space Complexity:** $O(m)$.

## 4. Reference Solution
See [countTheArrays.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/countTheArrays.js).
