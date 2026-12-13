# Shohag Loves GCD (Codeforces 2039D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [2039D](https://codeforces.com/problemset/problem/2039/D)
- **Difficulty / Rating:** 1700
- **Tags:** constructive algorithms, greedy, math, number theory
- **Solution File:** `shohagLovesGCD.js`

## 2. Core Intuition & Algorithm
Along any divisor chain $i_1 \mid i_2 \mid \dots \mid i_r$, all assigned values must be distinct. Setting $a_i = S[m - 1 - \Omega(i)]$ (where $\Omega(i)$ is the number of prime factors with multiplicity, precomputed globally up to $10^5$) is valid whenever $m > \lfloor \log_2 n \rfloor$ and is provably lexicographically maximal by strong induction on $i$.

## 3. Complexity
- **Time:** $O(N \log N)$ precompute + $O(n)$ per test case
- **Space:** $O(N)$ global + $O(n)$ output

## 4. Edge Cases & Numeric Safety
- Output `-1` whenever $m \le \lfloor \log_2 n \rfloor$; global precompute prevents $t = 10^4$ TLE.
