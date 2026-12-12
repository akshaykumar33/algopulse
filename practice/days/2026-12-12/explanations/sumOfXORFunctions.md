# [1879D — Sum of XOR Functions](https://codeforces.com/problemset/problem/1879/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** bitmasks, combinatorics, divide and conquer, dp, math

## 1. Intuition & Core Invariant
Bitwise XOR decomposes independently across bit positions $b \in [0, 29]$.
Using prefix XORs $P_0 = 0, P_r = \bigoplus_{i=1}^r a_i$, the subarray $[l, r]$ (0-indexed prefix pair $l' = l - 1 < r$) has length $r - l'$ and bit $b$ equal to $1$ iff $(P_r)_b \ne (P_{l'})_b$.
Thus for a fixed bit $b$ and right endpoint $r$, we sum $(r - l') = r \cdot \text{cnt}_{\bar{v}} - \text{sum}_{\bar{v}}$ over all earlier prefixes $l'$ whose $b$-th bit is $\bar{v} = 1 - (P_r)_b$.

## 2. Algorithm Walkthrough
1. Build prefix XOR array `pref[0..n]`.
2. For each bit $b = 0..29$:
   - Initialize `cnt0 = 1, sum0 = 0, cnt1 = 0, sum1 = 0, cur = 0`.
   - For $r = 1..n$, if bit $b$ of `pref[r]` is 1, add `(r * cnt0 - sum0) mod MOD` to `cur` and increment `cnt1`, `sum1 += r`; otherwise use `cnt1, sum1` and update `cnt0, sum0`.
   - Add `BigInt(cur) * (1n << BigInt(b))` modulo `998244353` to `ans`.

## 3. Complexity
- **Time Complexity:** $O(30 \cdot n)$.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See `solutions/sumOfXORFunctions.js`.
