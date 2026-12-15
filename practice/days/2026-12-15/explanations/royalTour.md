# Royal Tour (CodeChef CC-ROYALTOUR)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-ROYALTOUR](https://www.codechef.com/problems/ROYALTOUR)
- **Difficulty / Rating:** 1333
- **Tags:** codechef
- **Solution File:** `royalTour.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
Because an $N \times M$ chessboard is $\ell_\infty$-convex, the king can move between any two cells in exact Chebyshev distance $\max(|x_1 - x_2|, |y_1 - y_2|)$. Minimizing the tour over all $4! = 24$ visit orders of the four corners $(1,1), (1,M), (N,1), (N,M)$ gives the exact optimum.

## 3. Complexity
- **Time:** $O(1)$ per test case.
- **Space:** $O(1)$.
