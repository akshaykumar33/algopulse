# Dominance Swap (CodeChef CC-DOMSWAP)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-DOMSWAP](https://www.codechef.com/problems/DOMSWAP)
- **Difficulty / Rating:** 1291
- **Tags:** codechef
- **Solution File:** `dominanceSwap.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
Swapping $B_X$ and $B_Y$ only alters outcomes for pairs $(X, Y)$ (all $A_X A_Y$ pairs invert) and pairs $(X, k)$ or $(Y, k)$ where $B_k$ lies strictly between $\min(B_X, B_Y)$ and $\max(B_X, B_Y)$. Summing $A_k$ over those intermediate types gives $A_X A_Y + (A_X + A_Y) \sum A_k$.

## 3. Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$.
