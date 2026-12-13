# Short Task (Codeforces 1512G)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1512G](https://codeforces.com/problemset/problem/1512/G)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, dp, math, number theory
- **Solution File:** `shortTask.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Since $d(n) \ge n$, any answer $n$ for $d(n) = c \le 10^7$ must satisfy $n \le 10^7$.
- Run an $O(M)$ linear sieve up to $M = 10^7$ using `Int32Array` (`lp`, `sig`, `ans`, plus `primes` — ~123 MB total) to compute the smallest prime factor `lp[i]`.
- Using multiplicativity of $d(n)$, compute $d(i)$ for $i = 2..M$ from $d(i / p^k) \cdot (1 + p + \dots + p^k)$ and record the first (smallest) $i$ achieving each value $s \le M$ in `ans[s]`.

## 3. Complexity
- **Time Complexity:** $O(M + t)$ with $M = 10^7$.
- **Space Complexity:** $O(M)$ (~123 MB).
