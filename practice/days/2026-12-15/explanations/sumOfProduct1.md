# Sum of Product 1 (CodeChef CC-SUMOFPROD1)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SUMOFPROD1](https://www.codechef.com/problems/SUMOFPROD1)
- **Difficulty / Rating:** 1340
- **Tags:** codechef
- **Solution File:** `sumOfProduct1.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
In a binary array, a subarray product is $1$ iff the subarray consists solely of $1$s. Tracking the current consecutive streak `ones` of $1$s and adding `ones` at each $A_i = 1$ counts all all-one subarrays in one pass.

## 3. Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(1)$.
