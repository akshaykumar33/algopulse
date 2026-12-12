# [CC-SFFES — Street Food Festival](https://www.codechef.com/problems/SFFES)

**Platform:** CodeChef | **Rating / Difficulty:** 1692 | **Tags:** codechef

## 1. Intuition & Core Invariant
An optimal assignment always keeps stalls in sorted order $0 \le x'_0 < x'_1 < \dots < x'_{N-1}$ with $x'_i \ge x'_{i-1} + T$. A shift bound $D$ is feasible iff $iT - x_i \le D$ for all $i$ and $x_j - D + (i - j)T \le x_i + D$ for all $j \le i$.

## 2. Algorithm Walkthrough
1. Parse decimals cleanly into exact `BigInt` thousandths to eliminate floating-point drift.
2. Track `maxY = max_{j <= i} (x_j - jT)` and take $2D = \max(0, 2(iT - x_i), \text{maxY} - (x_i - iT))$.
3. Scale $2D$ by $5$ to obtain $D \times 10^4$ as an exact `BigInt` and format with $4$ decimal places.

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case.
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See [streetFoodFestival.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/streetFoodFestival.js).
