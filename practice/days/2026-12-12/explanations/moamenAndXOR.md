# [1557C — Moamen and XOR](https://codeforces.com/problemset/problem/1557/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** bitmasks, combinatorics, dp, math, matrices

## 1. Intuition & Core Invariant
Compare `AND(a)` and `XOR(a)` from the most significant bit ($k - 1$) down to $0$:
- If $n$ is **odd**: setting all $n$ bits to $1$ gives `AND_bit = 1 = XOR_bit`, and any even count of $1$s gives `0 = 0`. A strict win (`1 > 0`) on a bit is impossible, so every bit must tie in $2^{n-1} + 1$ ways, giving $(2^{n-1} + 1)^k$.
- If $n$ is **even**: all $1$s gives a strict win (`1 > 0`, 1 way), leaving the remaining $j$ lower bits arbitrary ($2^{n j}$ ways). Tying (`0 = 0`) has $2^{n-1} - 1$ ways. Summing over all-tie plus first-win at bit $j$ gives $\text{tie}^k + \sum_{j=0}^{k-1} \text{tie}^{k-1-j} (2^n)^j$, computed in $O(\log k)$ via geometric series.

## 2. Algorithm Walkthrough
1. Handle $k = 0$ immediately (`1`).
2. Compute $2^{n-1} \bmod (10^9 + 7)$ via `BigInt` modular exponentiation.
3. Apply the odd or even closed-form (handling `2^n ≡ tie` gracefully as `k * tie^{k-1}`).

## 3. Complexity
- **Time Complexity:** $O(\log n + \log k)$ per testcase.
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See `solutions/moamenAndXOR.js`.
