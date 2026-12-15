# Walk (CodeChef CC-WALK)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-WALK](https://www.codechef.com/problems/WALK)
- **Difficulty / Rating:** 1247
- **Tags:** codechef
- **Solution File:** `walk.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
To decrease velocity by at least $1$ after each segment while keeping $V_i \ge W_i$, the tightest choice sets $V_i = V - i$ ($0$-indexed), requiring $V \ge W_i + i$ for all $i$. Thus the minimum initial velocity is $\max_{0 \le i < N} (W_i + i)$.

## 3. Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(1)$.
