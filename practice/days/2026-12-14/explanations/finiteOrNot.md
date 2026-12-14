# Finite or not? (Codeforces 983A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [983A](https://codeforces.com/problemset/problem/983/A)
- **Difficulty / Rating:** 1700
- **Tags:** implementation, math
- **Solution File:** `finiteOrNot.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- After reducing $p/q$ by $\gcd(p, q)$ to $p'/q'$, the fraction terminates in base $b$ if and only if every prime factor of $q'$ divides $b$.
- Repeatedly set $g = \gcd(q', g)$ (initially $g = \gcd(q', b)$) and divide all powers of $g$ out of $q'$ until $g = 1$. The fraction is finite iff $q' = 1$ at termination. Use `BigInt` for $10^{18}$ bounds.

## 3. Complexity
- **Time Complexity:** $O(n \log(\max(q, b)))$
- **Space Complexity:** $O(1)$ per query
