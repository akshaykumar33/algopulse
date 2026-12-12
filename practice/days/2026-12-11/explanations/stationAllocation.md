# Station Allocation (CodeChef CC-STATALLOC)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-STATALLOC](https://www.codechef.com/problems/STATALLOC)
- **Rating:** 1807
- **Solution File:** `stationAllocation.js`

## 2. Core Intuition & Algorithm
Let $S = \sum_{i=1}^N C_i$. Choosing cabin $i$ for the crew requires:
$$f(C_i) = \max(0, X - C_i) + \max(0, Y - (S - C_i))$$
extra capacity tokens.

Notice that $f(c)$ is non-increasing for $c \le X$ (slope $-1$ or $0$) and non-decreasing for $c \ge X$ (slope $0$ or $+1$). Therefore, the minimum over all $C_i$ is always achieved at either the largest $C_i \le X$ or the smallest $C_i \ge X$.

Sort $C$ once per test case, and for each query $(X, Y)$ binary search `lower_bound(C, X)` and take the minimum of the two adjacent candidates.

## 3. Complexity
- **Time Complexity:** $O((N + Q) \log N)$ per test case.
- **Space Complexity:** $O(N)$ for the sorted capacities.
