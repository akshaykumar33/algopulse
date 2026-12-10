# Flowers (Codeforces 474D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [474D](https://codeforces.com/problemset/problem/474/D)
- **Difficulty / Rating:** 1700
- **Tags:** dp
- **Solution File:** `flowers.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Linear DP Recurrence:** Let `dp[i]` be the number of valid flower sequences of exact length $i$. The sequence ends either with one red flower (`R`, leaving length $i - 1$) or a block of $k$ white flowers (`W...W`, leaving length $i - k$ if $i \ge k$):
   $$dp[i] = \bigl(dp[i - 1] + [i \ge k] \cdot dp[i - k]\bigr) \bmod (10^9 + 7), \quad dp[0] = 1.$$
2. **Prefix Sum Queries:** Precompute `pref[i] = (pref[i - 1] + dp[i]) % MOD` up to $10^5$ once. Each query `[a, b]` is answered in $O(1)$ as `(pref[b] - pref[a - 1] + MOD) % MOD`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(\max b + t)$ | Precomputation up to $10^5$ plus $O(1)$ per query ($t \le 10^5$). |
| **Space Complexity** | $O(\max b)$ | Two `Int32Array(100001)` tables. |

---

## 4. Edge Cases & Boundary Conditions
- **$k = 1$:** `dp[i] = 2 * dp[i - 1]`, i.e., $2^i \bmod (10^9 + 7)$.
- **Modulo subtraction:** Adding `MOD` when `pref[b] - pref[a - 1] < 0` ensures a non-negative remainder.
