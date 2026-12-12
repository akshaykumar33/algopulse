# A power B mod C (CodeChef CC-APOWBMODC)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-APOWBMODC](https://www.codechef.com/problems/APOWBMODC)
- **Rating:** 1853
- **Solution File:** `aPowerBModC.js`

## 2. Core Intuition & Algorithm
We need integers $2 \le A < B < C \le 10^{18}$ such that $C \mid A^B$ and $A \mid B^C$.

- For $A = 2$, $(B, C) = (4, 8)$ satisfies $2 < 4 < 8 \le 10^{18}$, $8 \mid 2^4 = 16$, and $2 \mid 4^8$.
- For any $A \ge 3$, choose $B = 2A$ and $C = A^2$:
  - $A < 2A < A^2 \le (10^9)^2 = 10^{18}$.
  - $A^B = A^{2A}$ is clearly divisible by $C = A^2$ since $2A \ge 2$.
  - $B^C = (2A)^{A^2}$ is divisible by $A$ since $A \mid 2A$.

`BigInt` is used because $A^2$ reaches $10^{18} > 2^{53} - 1$.

## 3. Complexity
- **Time Complexity:** $O(1)$ per test case.
- **Space Complexity:** $O(1)$ auxiliary.
