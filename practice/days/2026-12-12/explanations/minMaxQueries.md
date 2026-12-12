# [CC-MNMXQR — Min-Max Queries](https://www.codechef.com/problems/MNMXQR)

**Platform:** CodeChef | **Rating / Difficulty:** 1868 | **Tags:** codechef

## 1. Intuition & Core Invariant
By induction on $M$, alternating adjacent maxima (even length) and adjacent minima (odd length) collapses the array to a local formula at its center: for $M = 1$, $B_0$; for even $M = 2k$, $\max(B_{k-1}, B_k)$; for odd $M = 2k + 1 \ge 3$, $\min(B_k, \max(B_{k-1}, B_{k+1}))$.

## 2. Algorithm Walkthrough
1. Store $A$ in an `Int32Array(n)` and handle type-1 point updates in $O(1)$.
2. Answer type-2 range queries in $O(1)$ using the middle indices of $A[L..R]$.

## 3. Complexity
- **Time Complexity:** $O(N + Q)$ per test case.
- **Space Complexity:** $O(N)$.

## 4. Reference Solution
See [minMaxQueries.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/minMaxQueries.js).
