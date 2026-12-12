# [1393C — Pinkie Pie Eats Patty-cakes](https://codeforces.com/problemset/problem/1393/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** constructive algorithms, greedy, math, sortings

## 1. Intuition & Core Invariant
Let $M$ be the maximum frequency among all fillings ($M \ge 2$ is guaranteed), and let $c$ be the number of fillings achieving frequency $M$.
If the minimum gap between equal fillings is $d$, each of the $c$ most frequent fillings must space its $M$ occurrences at least $d + 1$ apart, forcing its last occurrence to lie at index $\ge (M - 1)(d + 1)$. Since all $c$ final occurrences occupy distinct indices in $[0, n - 1]$, we must have:
$$(M - 1)(d + 1) + c \le n \implies d \le \left\lfloor \frac{n - c}{M - 1} \right\rfloor - 1.$$
By distributing the $c$ max-frequency elements at the start of $M$ blocks and scattering all remaining elements (each of frequency $\le M - 1$) across the first $M - 1$ blocks, this upper bound is always achievable.

## 2. Algorithm Walkthrough
1. Count the frequency of each filling $a_i$ in `freq`.
2. Find `maxF = max(freq)` and `cntMax` (number of fillings with `freq === maxF`).
3. Output `Math.floor((n - cntMax) / (maxF - 1)) - 1`.

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case, $O(\sum n)$ total.
- **Space Complexity:** $O(n)$ per test case.

## 4. Reference Solution
See [pinkiePieEatsPattyCakes.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/pinkiePieEatsPattyCakes.js).
