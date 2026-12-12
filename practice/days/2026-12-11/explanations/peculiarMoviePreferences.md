# [1628B — Peculiar Movie Preferences](https://codeforces.com/problemset/problem/1628/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** greedy, strings

## 1. Intuition & Core Invariant
Every string has length at most 3.
- Any single-character string, `aa`, or `aba` is already a palindrome of length 1.
- Otherwise, every remaining string has length 2 or 3. In any minimal palindromic subsequence of length $\ge 2$, comparing the first and last strings $A$ and $B$:
  - If $|A| = |B|$, then $B = \text{rev}(A)$, so $[A, B]$ alone is a palindrome.
  - If $|A| = 2, |B| = 3$, then $A = xy$ forces $B = zyx$, so $A + B = xyzyx$ is already a palindrome.
  - Symmetrically, if $|A| = 3, |B| = 2$, $A = xyz$ forces $B = yx$, so $A + B = xyzyx$ is already a palindrome.

Thus an awesome subsequence exists iff there is a single palindromic string or an ordered pair $(s_i, s_j)$ ($i < j$) forming a palindrome.

## 2. Algorithm Walkthrough
1. Scan strings left to right while maintaining three sets: `s2` (length-2 strings seen), `s3` (length-3 strings seen), and `s3p` (2-character prefixes of length-3 strings seen).
2. If the current string $s$ is a palindrome (`len === 1 || s[0] === s[len - 1]`), answer `YES`.
3. For `len === 2`, check whether `rev(s)` is in `s2` or `s3p`; then insert `s` into `s2`.
4. For `len === 3`, check whether `rev(s)` is in `s3` or `s[2] + s[1]` is in `s2`; then insert `s` into `s3` and `s[0] + s[1]` into `s3p`.

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case, $O(\sum n)$ overall.
- **Space Complexity:** $O(n)$ for the sets.

## 4. Reference Solution
See `solutions/peculiarMoviePreferences.js`.
