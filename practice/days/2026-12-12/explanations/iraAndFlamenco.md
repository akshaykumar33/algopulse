# [1833F — Ira and Flamenco](https://codeforces.com/problemset/problem/1833/F)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** combinatorics, constructive algorithms, data structures, implementation, math, sortings, two pointers

## 1. Intuition & Core Invariant
Choosing $m$ students with pairwise distinct levels and $\max - \min < m$ forces the $m$ levels to be $m$ consecutive integers $x, x+1, \dots, x+m-1$.
After compressing the sorted array into unique values $u_j$ with multiplicities $c_j$, every maximal contiguous run where $u_{j+1} = u_j + 1$ contributes $\prod_{j=i}^{i+m-1} c_j \pmod{10^9 + 7}$ for each length-$m$ window inside the run. Splitting each run into blocks of size $m$ with prefix and suffix products answers every window product in $O(1)$ without modular inverses.

## 2. Algorithm Walkthrough
1. If $m = 1$, every student forms a valid dance, so print $n \bmod (10^9 + 7)$.
2. Numerically sort $a$ and compress into unique values $u$ and counts $c$.
3. For each maximal consecutive-value run of length $\ge m$, build block-wise `pref` and `suff` products of block size $m$.
4. Sum window products across each run modulo $10^9 + 7$.

## 3. Complexity
- **Time Complexity:** $O(n \log n)$ per test case, $O(\sum n \log n)$ total.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See [iraAndFlamenco.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/iraAndFlamenco.js).
