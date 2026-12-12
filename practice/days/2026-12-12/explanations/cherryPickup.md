# Cherry Pickup (LeetCode LC-741)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-741](https://leetcode.com/problems/cherry-pickup/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `cherryPickup.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Model the round trip `(0,0) -> (n-1,n-1) -> (0,0)` simultaneously as two walkers starting at `(0,0)` moving down/right for `2n - 2` steps.
2. At total step `t = r1 + c1 = r2 + c2`, state `dp[r1][r2]` tracks the maximum cherries collected when walker 1 is at `(r1, t - r1)` and walker 2 is at `(r2, t - r2)`.
3. Add `grid[r1][c1]` plus `grid[r2][c2]` only if `r1 !== r2` so shared cells are counted once; clamp negative unreachable results to `0`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N^3)$ |
| **Space Complexity** | $O(N^2)$ |

---

## 4. Edge Cases & Boundary Conditions
- `n = 1` returns `grid[0][0]` directly.
- If thorns block all paths to `(n - 1, n - 1)`, `dp[n - 1][n - 1]` stays negative and `Math.max(0, ...)` returns `0`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/cherryPickup.js
```