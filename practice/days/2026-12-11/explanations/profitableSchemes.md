# Profitable Schemes (LeetCode LC-879)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-879](https://leetcode.com/problems/profitable-schemes/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `profitableSchemes.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. 0/1 Knapsack DP where `dp[j][p]` counts schemes using `j` members (`0 <= j <= n`) with profit capped at `minProfit` (`p = minProfit` means `>= minProfit`).
2. Iterate crimes sequentially, updating `j` from `n` down to `group[i]` so each crime is used at most once.
3. Since `group[i] >= 1`, `j - group[i] < j` strictly, guaranteeing row `j - g` has not been modified in the current crime step even when `profit[i] === 0`.

```mermaid
flowchart TD
    A["dp[0][0] = 1"] --> B["For each crime (g, pr)"]
    B --> C["For j = n down to g, p = minProfit down to 0"]
    C --> D["np = min(minProfit, p + pr)"]
    D --> E["dp[j][np] = (dp[j][np] + dp[j-g][p]) % MOD"]
    E --> F["Sum dp[0..n][minProfit] % MOD"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(M \cdot N \cdot P)$ | With `M, N, P <= 100`, at most `10^6` state updates (`~3ms`). |
| **Space Complexity** | $O(N \cdot P)$ | Flat `Int32Array((n + 1) * (minProfit + 1))`. |

---

## 4. Edge Cases & Boundary Conditions
- `minProfit = 0`: empty subset (`0` crimes) is valid and counted by `dp[0][0] = 1`.
- Crimes with `group[i] > n` are skipped immediately.
- Single addition mod `10^9 + 7` fits inside signed 32-bit `Int32Array`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/profitableSchemes.js
```
