# Just Like Mob! (CodeChef CC-MOBKUN)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MOBKUN](https://www.codechef.com/problems/MOBKUN)
- **Difficulty / Rating:** 1242
- **Tags:** codechef
- **Solution File:** `justLikeMob.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
Years repeat in cycles of length $K$, with total cycle duration $C = KN + M$ days. Using $0$-indexed day $r = (X - 1) \bmod C$, the first $(K-1)N$ days belong to normal years and the remaining $N + M$ days belong to the $K$-th (MOB) year, so day $X$ is in a MOB year iff $r \ge (K-1)N$.

## 3. Complexity
- **Time:** $O(1)$ per test case.
- **Space:** $O(1)$.
