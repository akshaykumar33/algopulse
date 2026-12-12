# Rectangle Area II (LeetCode LC-850)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-850](https://leetcode.com/problems/rectangle-area-ii/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `rectangleAreaII.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Collect and sort all unique `x`-coordinates (`<= 2N <= 400`) to partition the plane into vertical slabs `[x_i, x_{i+1}]`.
2. Pre-sort all rectangles once by `y1` ascending so that within each vertical slab, active rectangles (`rx1 <= x_i` and `rx2 >= x_{i+1}`) are already ordered by `y1`.
3. Sweep `y`-intervals linearly to compute `coveredY` and accumulate `BigInt(dx) * BigInt(coveredY)` modulo `10^9 + 7`.

```mermaid
flowchart TD
    A["Unique sorted xs; sort rects by y1"] --> B["For each slab [x1, x2]"]
    B --> C["Merge y-intervals of active rects"]
    C --> D["ans = (ans + BigInt(dx) * BigInt(coveredY)) % MOD"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N^2)$ | At most `2N` slabs each scanning `N <= 200` pre-sorted rectangles (`~0.6ms`). |
| **Space Complexity** | $O(N)$ | Coordinate list and sorted rectangle references. |

---

## 4. Edge Cases & Boundary Conditions
- Single `10^9 x 10^9` rectangle yields area `10^18` > `Number.MAX_SAFE_INTEGER`; `BigInt` ensures exact modulo `49`.
- Disjoint slabs with zero active rectangles add `0`.
- Nested and partially overlapping intervals merged accurately.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/rectangleAreaII.js
```
