# [486C — Palindrome Transformation](https://codeforces.com/problemset/problem/486/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** brute force, greedy, implementation

## 1. Intuition & Core Invariant
Each mirrored pair $(i, n - 1 - i)$ for $0 \le i < \lfloor n/2 \rfloor$ can be fixed at either index using $\min(|s[i] - s[j]|, 26 - |s[i] - s[j]|)$ vertical key presses.
Because the cursor and pairs are symmetric, reflecting $p$ into the first half ($p \leftarrow \min(p, n - 1 - p)$) preserves all pairwise distances, and an optimal horizontal tour never needs to leave the first half $[0, \lfloor n/2 \rfloor - 1]$.

## 2. Algorithm Walkthrough
1. Convert $p$ to 0-based and reflect $p = n - 1 - p$ if $p \ge \lfloor n/2 \rfloor$.
2. Sum the cyclic alphabet distance for every pair $(i, n - 1 - i)$ with $s[i] \neq s[n - 1 - i]$, tracking the leftmost and rightmost mismatched indices $l$ and $r$ in $[0, \lfloor n/2 \rfloor - 1]$.
3. If at least one mismatch exists, add $\min(|p - l|, |p - r|) + (r - l)$ horizontal steps to cover $[l, r]$.

## 3. Complexity
- **Time Complexity:** $O(n)$.
- **Space Complexity:** $O(n)$ for the input string.

## 4. Reference Solution
See `solutions/palindromeTransformation.js`.
