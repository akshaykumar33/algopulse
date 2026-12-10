# Minimum Smoke (CodeChef CC-MISMO)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MISMO](https://www.codechef.com/problems/MISMO)
- **Difficulty / Rating:** 1650
- **Tags:** codechef, dp, interval-dp
- **Solution File:** `minimumSmoke.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Order-Invariant Subsegment Color:** Combining any contiguous subsegment $[l, r]$ in any order always produces a single mixture of color $(\sum_{i=l}^r A_i) \bmod 100$.
2. **Interval DP:** Let $dp[l][r]$ be the minimum smoke required to merge $[l, r]$ into one mixture. Splitting at the last merge $k \in [l, r-1]$:
   $$dp[l][r] = \min_{l \le k < r} \left( dp[l][k] + dp[k+1][r] + \text{color}(l, k) \cdot \text{color}(k+1, r) \right)$$
   with $dp[i][i] = 0$.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N^3)$ | Three nested loops over length, left endpoint, and split point ($N \le 100$). |
| **Space Complexity** | $O(N^2)$ | DP table and prefix sum array. |

---

## 4. Edge Cases & Boundary Conditions
- **Single test case:** Input starts directly with $N$.
- **$N = 1$:** Loop over $d \ge 2$ does not run; outputs `0`.
- **Color $0$:** Smoke products remain non-negative integers $\le 10^6$.
