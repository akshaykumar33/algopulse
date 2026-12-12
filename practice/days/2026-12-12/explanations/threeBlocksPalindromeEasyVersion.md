# [1335E1 — Three Blocks Palindrome (easy version)](https://codeforces.com/problemset/problem/1335/E1)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, brute force, data structures, dp, two pointers

## 1. Intuition & Core Invariant
A three-blocks palindrome has the form `[a]*x + [b]*y + [a]*x` with $x, y \ge 0$ and $a, b \in [1, 26]$.
If we fix the outer value $a$ and the prefix/suffix block length $x \ge 1$, the optimal positions for the $x$ left occurrences of $a$ are its earliest $x$ occurrences, and for the $x$ right occurrences of $a$ are its latest $x$ occurrences, because that leaves the widest possible middle interval $[L, R]$ for the middle block `[b]*y`.
Inside $[L, R]$, we simply pick the value $b \in [1, 26]$ with maximum frequency using prefix counts. The $x = 0$ case is covered by taking the total frequency of each value $a$.

## 2. Algorithm Walkthrough
1. For each value $v \in [1, 26]$, record its sorted occurrence indices `pos[v]` and build a prefix count table `pref[v][i]`.
2. Initialize `ans` to the maximum total frequency of any single value ($x = 0$).
3. For each $v \in [1, 26]$ and each $x \in [1, \lfloor |\text{pos}[v]| / 2 \rfloor]$:
   - Let $L = \text{pos}[v][x - 1] + 1$ and $R = \text{pos}[v][m - x] - 1$.
   - Find $\max_{b \in [1, 26]} (\text{pref}[b][R + 1] - \text{pref}[b][L])$ if $L \le R$.
   - Update `ans = max(ans, 2 * x + mid)`.

## 3. Complexity
- **Time Complexity:** $O(26 \cdot n)$ per testcase; $O(26 \sum n)$ total.
- **Space Complexity:** $O(26 \cdot n)$ for prefix counts.

## 4. Reference Solution
See `solutions/threeBlocksPalindromeEasyVersion.js`.
