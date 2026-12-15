# Broken Telephone (CodeChef CC-BROKPHON)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-BROKPHON](https://www.codechef.com/problems/BROKPHON)
- **Difficulty / Rating:** 1204
- **Tags:** codechef
- **Solution File:** `brokenTelephone.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
Whenever two adjacent players report different messages ($A_i \neq A_{i+1}$), at least one of them made a mistake. Hence player $i$ could be at fault iff $A_i \neq A_{i-1}$ or $A_i \neq A_{i+1}$.

## 3. Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$.
