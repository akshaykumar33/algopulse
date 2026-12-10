# [1325D — Ehab the Xorcist](https://codeforces.com/problemset/problem/1325/D)

**Platform:** Codeforces | **Rating:** 1700 | **Tags:** bitmasks, constructive algorithms, greedy, number theory

## 1. Intuition & Core Invariant
For any multiset of nonnegative integers, the bitwise XOR $u$ and sum $v$ must share the same parity ($v \ge u$ and $(v - u)$ even). Using the identity $a + b = (a \oplus b) + 2(a \,\&\, b)$:
- $u = v = 0$: length `0`.
- $u = v > 0$: `[u]` of length `1`.
- Let $x = (v - u)/2 > 0$. If $u \,\&\, x = 0$, the pair `[u + x, x]` achieves $a \oplus b = u$, $a + b = v$, with both elements strictly positive (length `2`).
- Otherwise length `2` is impossible because both $a \,\&\, b = x$ and $a \oplus b = u$ cannot simultaneously have a $1$ at the same bit position; `[u, x, x]` (all positive since $u > 0, x > 0$) achieves length `3`.

## 2. Complexity
- **Time Complexity:** $O(1)$ using `BigInt` arithmetic.
- **Space Complexity:** $O(1)$.

## 3. Reference Solution
See `solutions/ehabTheXorcist.js`.
