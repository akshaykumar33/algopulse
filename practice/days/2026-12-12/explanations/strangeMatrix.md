# [CC-RRMATRIX — Strange Matrix](https://www.codechef.com/problems/RRMATRIX)

**Platform:** CodeChef | **Rating / Difficulty:** 1922 | **Tags:** codechef

## 1. Intuition & Core Invariant
In 0-indexed coordinates $(i, j)$, row-major value equals column-major value iff $iM + j + 1 = jN + i + 1$, which simplifies to $i(M - 1) = j(N - 1)$.

## 2. Algorithm Walkthrough
1. Let $g = \gcd(N - 1, M - 1)$.
2. The solutions $(i, j)$ with $0 \le i < N, 0 \le j < M$ are parameterized by $i = k(N-1)/g, j = k(M-1)/g$ for $0 \le k \le g$ (and when $N=1$ or $M=1$, $\gcd(0, x) + 1 = x + 1$ also gives the exact answer).
3. Print $\gcd(N - 1, M - 1) + 1$.

## 3. Complexity
- **Time Complexity:** $O(\log(\min(N, M)))$ per test case.
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See [strangeMatrix.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/strangeMatrix.js).
