# Bulk Discount (CodeChef CC-BDISC)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-BDISC](https://www.codechef.com/problems/BDISC)
- **Difficulty / Rating:** 1138
- **Tags:** codechef
- **Solution File:** `bulkDiscount.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
Buying items in order $B_0, \dots, B_{N-1}$ costs $\sum_{i=0}^{N-1} \max(0, B_i - i)$. By a pairwise exchange argument, sorting $A$ in non-decreasing order minimizes this sum.

## 3. Complexity
- **Time:** $O(N \log N)$ per test case.
- **Space:** $O(N)$.
