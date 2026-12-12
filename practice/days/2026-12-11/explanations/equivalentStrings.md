# [559B — Equivalent Strings](https://codeforces.com/problemset/problem/559/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** divide and conquer, hashing, sortings, strings

## 1. Intuition & Core Invariant
Equivalence defines an equivalence relation whose unique canonical representative `canon(s)` is `s` if `|s|` is odd, and `min(canon(s1) + canon(s2), canon(s2) + canon(s1))` if `|s|` is even. Two strings are equivalent iff `canon(a) === canon(b)`.

## 2. Algorithm Walkthrough
1. Factor $n = m \cdot 2^k$ with $m$ odd.
2. Convert each string into a `Uint8Array` and canonicalize bottom-up iteratively for `step = 0 .. k - 1`: compare adjacent blocks of size `m << step` and swap them in place if the right block is lexicographically smaller.
3. Compare the resulting canonical byte arrays of `a` and `b`.

## 3. Complexity
- **Time Complexity:** $O(n \log n)$.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See `solutions/equivalentStrings.js`.
