# [1992E — Novice's Mistake](https://codeforces.com/problemset/problem/1992/E)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** brute force, constructive algorithms, implementation, math, strings

## 1. Intuition & Core Invariant
Since $n \le 100$ and $a \le 10000$, the true value $n \cdot a - b$ is strictly positive and less than $10^6$, so the non-empty truncated string has length $k \in [1, 6]$.
Let $d$ be the digit length of $n$, and let $\text{val}(n, k)$ be the integer formed by taking the first $k$ characters of $n$ repeated. Matching lengths gives $b = a \cdot d - k$, and matching values gives:
$$\text{val}(n, k) = n \cdot a - (a \cdot d - k) = a(n - d) + k.$$
For $n = 1$, $n - d = 0$ and $k = 1$ yields all $a \in [2, 10000]$ with $b = a - 1$. For $n \ge 2$, $n > d$, so each $k \in [1, 6]$ uniquely determines $a = \frac{\text{val}(n, k) - k}{n - d}$ whenever it is an integer.

## 2. Algorithm Walkthrough
1. If $n = 1$, output `9999` and all pairs `(a, a - 1)` for $2 \le a \le 10000$.
2. Otherwise, for each $k \in \{1, \dots, 6\}$, construct $\text{val}(n, k)$, check divisibility by $(n - d)$, compute $a$ and $b = a \cdot d - k$, and retain pairs satisfying $1 \le a, b \le 10000$ and $b \le a \cdot n$.

## 3. Complexity
- **Time Complexity:** $O(1)$ for $n \ge 2$; $O(10^4)$ for $n = 1$.
- **Space Complexity:** $O(1)$ auxiliary (or $O(10^4)$ for $n = 1$ output).

## 4. Reference Solution
See [noviceSMistake.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/noviceSMistake.js).
