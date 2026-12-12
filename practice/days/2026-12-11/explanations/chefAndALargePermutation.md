# Chef and A Large Permutation (CodeChef CC-CLPERM)

- **Platform:** CodeChef ([CC-CLPERM](https://www.codechef.com/problems/CLPERM)) | **Rating:** 1873 | **File:** `chefAndALargePermutation.js`

## Core Intuition
- Since chosen numbers are placed back after each move, move $X$ succeeds iff $X$ is a subset sum of $S = \{1 \dots N\} \setminus M$.
- Let $X_0$ be the smallest positive integer that cannot be formed. Move $X_0$ loses: if $X_0$ is odd, the first player loses (so Chef should move first for Mom to win); if $X_0$ is even, the second player loses (Mom should move first).
- Sort the $K$ missing numbers and process contiguous available ranges $[a, b]$. If $[1, \text{reach}]$ are all representable and $a \le \text{reach} + 1$, adding $[a, b]$ extends reachability continuously to $\text{reach} + \sum_{x=a}^b x$; otherwise $X_0 = \text{reach} + 1$.

## Complexity
- **Time:** $O(K \log K)$ per test case ($\sum K \le 5 \cdot 10^5$).
- **Space:** $O(K)$.

## Edge Cases
- $N \le 10^9 \implies \text{reach}$ can be $\approx 5 \cdot 10^{17} > 2^{53}-1$, so `BigInt` is mandatory to preserve exact parity of $X_0$.
- $K = 0$ is handled cleanly by the final $[1, N]$ block.
