# [CC-GRIDEVEN — Grid Construction (Even)](https://www.codechef.com/problems/GRIDEVEN)

**Platform:** CodeChef | **Rating / Difficulty:** 1902 | **Tags:** codechef

## 1. Intuition & Core Invariant
In any valid even-$N$ grid where every number $1..N$ appears $N$ times, the total sum is $N^2(N+1)/2$, forcing the sum of every adjacent pair of rows/columns to equal $N(N+1)$. Any Latin square gives every row and column sum equal to $N(N+1)/2$, so we only need a Latin square whose diagonals satisfy $S_1 + S_2 = N(N+1)$.

## 2. Algorithm Walkthrough
1. Use row cyclic shifts $A_{i,j} = ((j + \text{off}_i) \bmod N) + 1$ where $\text{off}$ is a permutation of $0..N-1$.
2. For $N \bmod 6 \ne 0$, interleave shifts `[0, N-1, 1, N-2, ...]`; for $N \bmod 6 = 0$, place even shifts `[0, 2, ..., N-2]` followed by odd shifts `[1, 3, ..., N-1]`.
3. Both constructions are valid Latin squares and satisfy $S_1 + S_2 = N(N+1)$.

## 3. Complexity
- **Time Complexity:** $O(N^2)$ per test case.
- **Space Complexity:** $O(N)$ per row buffer.

## 4. Reference Solution
See [gridConstructionEven.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/gridConstructionEven.js).
