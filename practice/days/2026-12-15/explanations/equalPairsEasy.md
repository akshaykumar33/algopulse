# Equal Pairs (Easy) (CodeChef CC-MAXEQEASY)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MAXEQEASY](https://www.codechef.com/problems/MAXEQEASY)
- **Difficulty / Rating:** 1338
- **Tags:** codechef
- **Solution File:** `equalPairsEasy.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
By convexity of $\binom{c}{2}$, assigning all $z$ zeros to the single positive value with the largest frequency $M$ maximizes the total number of equal pairs. If no positive values exist, all $z$ zeros share one new value, giving $\binom{z}{2}$.

## 3. Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$.
