# Dividing by 2 (CodeChef CC-DIV2)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-DIV2](https://www.codechef.com/problems/DIV2)
- **Difficulty / Rating:** 1213
- **Tags:** codechef
- **Solution File:** `dividingBy2.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
Every element can only reach the $\le 31$ prefixes in binary of $A_0$ (halving repeatedly down to $0$). Try each candidate target $v$ along the halving chain of $A_0$, count halving steps from every $A_i$ down to $v$, and take the minimum total.

## 3. Complexity
- **Time:** $O(N \log^2(\max A_i))$ per test case.
- **Space:** $O(N)$.
