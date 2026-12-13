# Mike and gcd problem (Codeforces 798C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [798C](https://codeforces.com/problemset/problem/798/C)
- **Difficulty / Rating:** 1700
- **Tags:** dp, greedy, number theory
- **Solution File:** `mikeAndGcdProblem.js`

## 2. Core Intuition & Algorithm
If $\gcd(a) > 1$, answer is `YES 0`. Otherwise only parity can raise the GCD (to 2). Pairing adjacent odds takes 1 move (`O,O -> E,E`), while a lone odd next to an even takes 2 moves (`O,E -> O,O -> E,E`). Sum $\lfloor L/2 \rfloor + 2(L \bmod 2)$ over maximal odd runs.

## 3. Complexity
- **Time:** $O(n + \log(\max a_i))$
- **Space:** $O(n)$

## 4. Edge Cases & Numeric Safety
- Already $\gcd > 1$; all odd array of odd length.
