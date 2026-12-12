# [CC-BIGDIF — Big Difference](https://www.codechef.com/problems/BIGDIF)

**Platform:** CodeChef | **Rating / Difficulty:** 1898 | **Tags:** codechef

## 1. Intuition & Core Invariant
Without loss of generality take $1 \le b < a \le N$ with $a - b \ge K$. If $N - K \le 0$, no valid pair exists. Because the product of the first 10 primes ($2 \cdot 3 \cdots 29 > 6.46 \cdot 10^9$) exceeds $10^9$, any $N \le 10^9$ is coprime to some $b \in [2, 29]$.

## 2. Algorithm Walkthrough
1. If $N - K \le 0$, print `-1 -1`.
2. If $1 \le N - K \le 30$, every feasible pair has $b \le 30$ and $a \in [K+1, N]$ (at most $900$ pairs), so test all such pairs directly.
3. If $N - K > 30$, pick $a = N$ and the smallest $b \in [2, 29]$ with $\gcd(N, b) = 1$; then $N - b > K$ and $\text{lcm}(N, b) - \gcd(N, b) = Nb - 1 \ge 2N - 1 > 2K$.

## 3. Complexity
- **Time Complexity:** $O(1)$ per test case (bounded by at most $900$ GCD checks).
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See [bigDifference.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/bigDifference.js).
