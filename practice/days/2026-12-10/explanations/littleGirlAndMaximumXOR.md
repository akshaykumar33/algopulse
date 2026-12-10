# [276D — Little Girl and Maximum XOR](https://codeforces.com/problemset/problem/276/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** bitmasks, dp, greedy, implementation, math

## 1. Intuition & Core Invariant
Because $l \le a \le b \le r$, any bit position higher than the most significant differing bit of $l$ and $r$ is identical in all numbers in $[l, r]$, so it must be $0$ in $a \oplus b$. Conversely, if $l$ and $r$ differ at highest bit $k$ ($r$ has $1$, $l$ has $0$), setting bit $k$ to $0$ and bits $0 \dots k-1$ to $1$ yields $a \ge l$, while setting bit $k$ to $1$ and bits $0 \dots k-1$ to $0$ yields $b \le r$, giving $a \oplus b = 2^{k+1} - 1$.

## 2. Algorithm Walkthrough
1. Read $l$ and $r$ as `BigInt` (up to $10^{18}$).
2. Compute $x = l \oplus r$.
3. If $x = 0$, output `0`.
4. Otherwise, let $B$ be the bit length of $x$, and output $(1 \ll B) - 1$.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(\log r)$.
- **Space Complexity:** $O(1)$.
- **Edge Cases:** $l = r$ outputs `0`; $l, r \le 10^{18}$ exceeds 53-bit `Number`, requiring `BigInt`.

## 4. Reference Solution
See `solutions/littleGirlAndMaximumXOR.js`.
