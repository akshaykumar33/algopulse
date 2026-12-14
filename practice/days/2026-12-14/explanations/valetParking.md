# Valet Parking (CodeChef CC-VALET)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-VALET](https://www.codechef.com/problems/VALET)
- **Difficulty / Rating:** 2397
- **Solution File:** `valetParking.js`

## 2. Core Intuition
Because $Y_i < X_i$ for every car $i$, starting to park car $i$ at any valid time $t \in [T_i, T_i + Y_i]$ finishes at $t + X_i \ge T_i + X_i > T_i + Y_i$, which is strictly past car $i$'s deadline. Thus a forward time-DP `dp[t]` can never reuse the same car twice. Sweep $t = 1 \dots \max(T_i + Y_i)$ while maintaining a lazy-deletion max-heap of active tips $A_i$ for each distinct parking duration $X_i \le 4000$, and relax `dp[t + x] = max(dp[t + x], dp[t] + maxTip[x])`.

## 3. Complexity
- **Time:** $O(N \log N + T_{\max} \cdot X_{\max})$.
- **Space:** $O(N + T_{\max} + X_{\max})$.
