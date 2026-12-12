# Swim in Rising Water (LeetCode LC-778)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-778](https://leetcode.com/problems/swim-in-rising-water/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `swimInRisingWater.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Because every elevation in `0 .. n^2 - 1` appears uniquely, record `pos[elevation] = r * n + c` for every cell.
2. Raise the water level `t` from `0` to `n^2 - 1`: mark `pos[t]` open and union it with open 4-directional neighbors via Disjoint Set Union.
3. Return the first `t` at which both `(0, 0)` and `(n - 1, n - 1)` are open and belong to the same connected component.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N^2 \alpha(N^2))$ |
| **Space Complexity** | $O(N^2)$ |

---

## 4. Edge Cases & Boundary Conditions
- `n = 1` immediately returns `grid[0][0]`.
- Both endpoints must be open (`open[0] && open[total - 1]`) before testing connectivity.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/swimInRisingWater.js
```