# [1709D — Rorororobot](https://codeforces.com/problemset/problem/1709/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, data structures, greedy, math

## 1. Intuition & Core Invariant
Since every move advances $k$ consecutive cells in one direction, $(x_f, y_f)$ is reachable from $(x_s, y_s)$ only if $|x_s - x_f|$ and $|y_s - y_f|$ are both divisible by $k$.
Because blocked cells only occupy the bottom $a_c$ rows of each column $c$, the safest way to cross horizontally between columns $y_s$ and $y_f$ is to climb as high as possible in column $y_s$:
$$x_{\max} = x_s + \left\lfloor \frac{n - x_s}{k} \right\rfloor \cdot k.$$
Any path must pass through all columns in $[L, R] = [\min(y_s, y_f), \max(y_s, y_f)]$ at a row $\le x_{\max}$, so crossing is possible if and only if $\max_{c \in [L, R]} a_c < x_{\max}$.

## 2. Algorithm Walkthrough
1. Build an iterative max segment tree over $a_1, \dots, a_m$.
2. For each query $(x_s, y_s, x_f, y_f, k)$:
   - Check $(x_s - x_f) \bmod k === 0$ and $(y_s - y_f) \bmod k === 0$.
   - Compute $x_{\max}$ and query the range maximum of $a$ over $[\min(y_s, y_f), \max(y_s, y_f)]$.
   - Print `YES` if the range maximum is $< x_{\max}$, else `NO`.

## 3. Complexity
- **Time Complexity:** $O(m + q \log m)$.
- **Space Complexity:** $O(m)$.

## 4. Reference Solution
See [rorororobot.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/rorororobot.js).
