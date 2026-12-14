# Increasing Max (CodeChef CC-INCMEX)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-INCMEX](https://www.codechef.com/problems/INCMEX)
- **Difficulty / Rating:** 1504
- **Solution File:** `increasingMax.js`

## 2. Core Intuition
Because operations proceed left-to-right ($i = 1 \dots N$) and only read $A_i \dots A_N$ (which have not been modified yet), the choice at index $i$ is completely independent of all other indices. The possible final values for $A_i$ are precisely the distinct suffix-to-prefix running maxima starting at index $i$. Scanning from right to left with a strictly decreasing monotonic stack (popping elements $\le A_i$ before pushing $A_i$) maintains these exact record maxima, so the number of choices at $i$ is the stack size after pushing $A_i$. Multiply all counts modulo $998244353$.

## 3. Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$.
