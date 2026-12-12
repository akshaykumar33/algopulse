# [CC-TRIPRI — TRIPLE PRIMES](https://www.codechef.com/problems/TRIPRI)

**Platform:** CodeChef | **Rating / Difficulty:** 1893 | **Tags:** codechef

## 1. Intuition & Core Invariant
Since $N$ is even, $a^2 + b^2 + c^2$ cannot be a sum of three odd squares (which would be odd). Thus one of the three distinct primes must be $2$, reducing the problem to finding distinct odd primes $3 \le b < c$ with $b^2 + c^2 = N - 4$.

## 2. Algorithm Walkthrough
1. Precompute all primes up to $10^5$ once using a Sieve of Eratosthenes.
2. For each test case, compute $M = N - 4$; if $M < 34$, print `NO`.
3. Iterate over odd primes $b$ with $2b^2 < M$ and check if $M - b^2$ is a perfect square $c^2$ with $c > b$ and $c$ prime.

## 3. Complexity
- **Time Complexity:** $O(S \log \log S + T \cdot \pi(\sqrt{N/2}))$ with $S = 10^5$.
- **Space Complexity:** $O(S)$.

## 4. Reference Solution
See [tRIPLEPRIMES.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/tRIPLEPRIMES.js).
