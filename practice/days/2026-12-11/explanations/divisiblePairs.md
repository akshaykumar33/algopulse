# Divisible Pairs (CodeChef CC-DIVPAIR)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-DIVPAIR](https://www.codechef.com/problems/DIVPAIR)
- **Rating:** 1835
- **Solution File:** `divisiblePairs.js`

## 2. Core Intuition & Algorithm
We count pairs $(a, b)$ with $1 \le a < b \le N$ and $M \mid (a + b)$. Partition $[1, N]$ by residue $r = x \bmod M$: let $q = \lfloor N/M \rfloor$ and $rem = N \bmod M$. Then $c_0 = q$, $c_r = q + 1$ for $1 \le r \le rem$, and $c_r = q$ for $rem < r < M$.

1. Residue $0$ pairs: $\binom{q}{2}$.
2. If $M$ is even, residue $M/2$ pairs: $\binom{c_{M/2}}{2}$.
3. Complementary residues $(r, M - r)$ for $1 \le r \le \lfloor (M-1)/2 \rfloor$: count in $O(1)$ how many $r$ have $(c_r, c_{M-r})$ equal to $(q+1, q+1)$, $(q+1, q)$, or $(q, q)$, and sum their products.

All arithmetic uses `BigInt` since $\binom{N}{2}$ can reach $5 \cdot 10^{17}$ for $N = 10^9$.

## 3. Complexity
- **Time Complexity:** $O(1)$ per test case.
- **Space Complexity:** $O(1)$ auxiliary.
