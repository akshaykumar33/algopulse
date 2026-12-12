# [1971G — XOUR](https://codeforces.com/problemset/problem/1971/G)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** data structures, dsu, sortings

## 1. Intuition & Core Invariant
Two numbers satisfy $x \oplus y < 4$ if and only if they agree on all bits $\ge 2$, i.e., `x >>> 2 === y >>> 2`. This is an equivalence relation, so elements partition into independent groups by `x >>> 2` that can be arbitrarily rearranged within their group's indices.

## 2. Algorithm Walkthrough
1. Group elements by `key = a[i] >>> 2` in a `Map`, counting frequencies of the last 2 bits `a[i] & 3` (`0..3`).
2. Iterate `i = 0 .. n - 1`, look up `a[i] >>> 2`, pick the smallest remaining remainder `r` in `0..3`, decrement its count, and place `(key << 2) | r` at position `i`.

## 3. Complexity
- **Time Complexity:** $O(n)$ expected per test case.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See `solutions/xOUR.js`.
