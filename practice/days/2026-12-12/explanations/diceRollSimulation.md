# Dice Roll Simulation (LeetCode LC-1223)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1223](https://leetcode.com/problems/dice-roll-simulation/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `diceRollSimulation.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Let `dp[i][j]` be the number of valid sequences of length `i` ending in face `j`, and `total[i]` their sum (`total[0] = 1`).
2. Appending `j` to any valid length `i-1` sequence gives `total[i-1]` candidates, minus the invalid ones ending in exactly `k = rollMax[j] + 1` consecutive `j`s whose prefix of length `i - k` did not end with `j`: `total[i - k] - dp[i - k][j]`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- `i === rollMax[j] + 1` subtracts `total[0] - dp[0][j] = 1`.
- Modular subtraction guarded with `if (ways < 0) ways += MOD`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/diceRollSimulation.js
```
