# [1368D — AND, OR and square sum](https://codeforces.com/problemset/problem/1368/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** bitmasks, greedy, math

## 1. Intuition & Core Invariant
Replacing $(x, y)$ with $(x \land y, x \lor y)$ preserves the total count $c_b$ of `1`-bits at every bit position $b \in [0, 19]$. Whenever two numbers are not comparable under submask inclusion, applying the operation strictly increases $x^2 + y^2$ (since $(x \lor y)^2 + (x \land y)^2 - x^2 - y^2 = 2(x \setminus y)(y \setminus x) > 0$). Thus the global maximum is uniquely reached when the numbers form a submask chain, i.e., element $i$ ($0 \le i < n$) gets bit $b$ iff $i < c_b$.

## 2. Algorithm Walkthrough
1. Count `cnt[b]` = number of elements with bit $b$ set for $b = 0 \dots 19$.
2. Reconstruct the optimal numbers for $i = 0 \dots n - 1$ by setting bit $b$ whenever $i < \text{cnt}[b]$ (breaking early once `val === 0`).
3. Accumulate $\sum \text{BigInt}(val)^2$ in `BigInt`.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(20 n)$.
- **Space Complexity:** $O(1)$.
- **Edge Cases:** $n = 2 \cdot 10^5$ with $a_i = 2^{20} - 1$ produces $\sum a_i^2 \approx 2.2 \cdot 10^{17} > 2^{53} - 1$, so **`BigInt` is mandatory** for the sum accumulator.

## 4. Reference Solution
See `solutions/aNDORAndSquareSum.js`.
