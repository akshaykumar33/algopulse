# Simple Permutation (Codeforces 2089A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [2089A](https://codeforces.com/problemset/problem/2089/A)
- **Difficulty / Rating:** 1700
- **Tags:** constructive algorithms, number theory
- **Solution File:** `simplePermutation.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Pick a prime $q$ near $\lfloor n/2 \rfloor$ (guaranteed to lie in $(\lfloor n/3 \rfloor, \lfloor 2n/3 \rfloor]$ for $n \ge 6$ by Bertrand's postulate, or $q = 2$ for $n < 6$).
- Start the permutation with $q, q-1, q+1, q-2, q+2, \dots, q-k, q+k$ where $k = \min(q-1, n-q)$. After $2m$ terms the prefix sum is $2mq - m$ (ceiling average $q$); after $2m+1$ terms the sum is $(2m+1)q$ (ceiling average $q$).
- This yields at least $1 + 2\lfloor n/3 \rfloor$ prime ceiling averages before appending the remaining integers.

## 3. Complexity
- **Time Complexity:** $O(n)$ per testcase after $O(N \log \log N)$ sieve
- **Space Complexity:** $O(N)$
