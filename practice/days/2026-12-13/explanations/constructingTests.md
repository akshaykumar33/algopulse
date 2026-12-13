# Constructing Tests (Codeforces 938C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [938C](https://codeforces.com/problemset/problem/938/C)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, brute force, constructive algorithms
- **Solution File:** `constructingTests.js`

## 2. Core Intuition & Algorithm
The maximum number of 1s in an $m$-free $n \times n$ matrix is $n^2 - \lfloor n/m \rfloor^2$. For $x = 0$, return `1 1`. For $x > 0$, factor $x = d \cdot e$ with $d < e$ and $d \equiv e \pmod 2$, setting $n = (d+e)/2$, $k = (e-d)/2$, and $m = \lfloor n/k \rfloor$, verifying $\lfloor n/m \rfloor = k$.

## 3. Complexity
- **Time:** $O(t \sqrt{x})$
- **Space:** $O(1)$

## 4. Edge Cases & Numeric Safety
- $x = 0$, odd/even $x$ with no valid $m$ (e.g. $x=1, 4, 5$).
