# [385C — Bear and Prime Numbers](https://codeforces.com/problemset/problem/385/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, brute force, data structures, dp, implementation, math, number theory

## 1. Intuition & Core Invariant
Instead of factorizing each $x_i$ individually, tally frequencies `cnt[v]` for $v \in [2, 10^7]$. During an Eratosthenes sieve up to $M = 10^7$, for every prime $p$ we compute $f(p) = \sum_{k=1}^{\lfloor M / p \rfloor} \text{cnt}[k \cdot p]$ directly by summing multiples of $p$ and store prefix sums `pref[i]` $= \sum_{p \le i} f(p)$. Since each $x_i \le 10^7$ has at most $8$ distinct prime factors, $\text{pref}[M] \le 8n \le 8 \cdot 10^6$, fitting comfortably in `Int32Array`.

## 2. Algorithm Walkthrough
1. Read $n$ numbers and increment `cnt[x_i]`.
2. Sieve primes up to $10^7$, accumulating `f(p)` into `pref[p]` and carrying forward `pref[i] = pref[i - 1]`.
3. For each query `[l, r]`, if `l > 10^7` print `0`; otherwise clamp `r = Math.min(r, 10^7)` and print `pref[r] - pref[l - 1]`.

## 3. Complexity
- **Time Complexity:** $O(n + M \log \log M + m)$ where $M = 10^7$.
- **Space Complexity:** $O(M)$.

## 4. Reference Solution
See [bearAndPrimeNumbers.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/bearAndPrimeNumbers.js).
