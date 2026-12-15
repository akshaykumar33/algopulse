# Budget Allotment (CodeChef CC-BUDGET25)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-BUDGET25](https://www.codechef.com/problems/BUDGET25)
- **Difficulty / Rating:** 1258
- **Tags:** codechef
- **Solution File:** `budgetAllotment.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
Sectors with $A_i \ge X$ already qualify and contribute total transferable surplus $\sum (A_i - X)$. Greedily satisfying sectors with the smallest deficits $X - A_j$ first maximizes the total number of sectors reaching $X$.

## 3. Complexity
- **Time:** $O(N \log N)$ per test case.
- **Space:** $O(N)$.
