# Parity Game (Codeforces 297A)

- **ID:** 297A | **Rating:** 1700 | **File:** `solutions/parityGame.js`

## Core Insight
Appending `parity(a)` can increase the number of `1`s in $a$ by at most $1$ (only when the current count is odd, making it even). Deleting from the front can only reduce or preserve the `1`-count. Thus the maximum achievable number of `1`s is $c_a + (c_a \bmod 2)$, and any target $b$ with $c_b \le c_a + (c_a \bmod 2)$ can be constructed by adjusting prefix parity before appending each character of $b$, then deleting the original prefix.

## Complexity
- **Time:** $O(|a| + |b|)$
- **Space:** $O(1)$ auxiliary
