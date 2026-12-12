# [1467B — Hills And Valleys](https://codeforces.com/problemset/problem/1467/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1600 | **Tags:** brute force, implementation

## 1. Intuition & Core Invariant
Changing a single element $a_i$ can only affect whether indices $i - 1$, $i$, and $i + 1$ are hills or valleys.
Moreover, all conditions at $i - 1, i, i + 1$ depend solely on how $a_i$ compares to $a_{i-1}$ and $a_{i+1}$, and setting $a_i = a_{i-1}$ or $a_i = a_{i+1}$ disables $i$ and one neighbor simultaneously while covering every optimal ordering against the other neighbor. Thus only two candidate values ($a_{i-1}$ and $a_{i+1}$) ever need to be checked for each $i$.

## 2. Algorithm Walkthrough
1. Count the initial number of hills and valleys `base`.
2. For each index $i \in [0, n - 1]$:
   - Compute `before = hv(i - 1) + hv(i) + hv(i + 1)`.
   - Temporarily set `a[i] = a[i - 1]` (if $i > 0$) and `a[i] = a[i + 1]` (if $i + 1 < n$), updating `best = min(best, base - before + after)`.
   - Restore `a[i]`.

## 3. Complexity
- **Time Complexity:** $O(n)$ per testcase; $O(\sum n)$ total.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See `solutions/hillsAndValleys.js`.
