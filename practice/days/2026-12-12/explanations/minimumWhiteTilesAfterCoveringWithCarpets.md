# Minimum White Tiles After Covering With Carpets (LeetCode LC-2209)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2209](https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumWhiteTilesAfterCoveringWithCarpets.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Early exit with `0` whenever `numCarpets * carpetLen >= n`.
2. Rolling 1D DP where `dp[i]` is the minimum visible white tiles in prefix `floor[0..i-1]`: either leave tile `i-1` uncovered (`ndp[i-1] + white[i-1]`) or end a carpet at `i-1` (`dp[max(0, i - carpetLen)]`).

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(numCarpets \cdot N)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- Overlapping carpets extending past index `0` map to `0`.
- All black tiles or `carpetLen === n`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/minimumWhiteTilesAfterCoveringWithCarpets.js
```
