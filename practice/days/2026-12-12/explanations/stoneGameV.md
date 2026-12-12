# Stone Game V (LeetCode LC-1563)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1563](https://leetcode.com/problems/stone-game-v/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `stoneGameV.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. For fixed left endpoint `l`, the partition `mid` where `sum(l..mid) <= sum(mid+1..r)` moves monotonically right as `r` increases because all `stoneValue[i] >= 1`.
2. Maintain prefix/suffix running maxima `leftMax[l][k] = max_{i<=k}(sum(l..i)+dp[l][i])` and `rightMax[k][r] = max_{i>=k}(sum(i..r)+dp[i][r])` to evaluate each interval `[l, r]` in $O(1)$ amortized time.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N^2)$ |
| **Space Complexity** | $O(N^2)$ |

---

## 4. Edge Cases & Boundary Conditions
- `n = 1` returns `0`.
- Exact tie `sum(l..mid) === sum(mid+1..r)` allows Alice to take either `leftMax[l][mid]` or `rightMax[mid+1][r]`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/stoneGameV.js
```
