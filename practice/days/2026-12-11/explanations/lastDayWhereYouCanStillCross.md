# Last Day Where You Can Still Cross (LeetCode LC-1970)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1970](https://leetcode.com/problems/last-day-where-you-can-still-cross/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `lastDayWhereYouCanStillCross.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Reversing time turns flooding into adding land cells one by one from day `N - 1` down to day `0`.
2. Maintain a Disjoint Set Union (DSU) with two virtual nodes: `TOP` (connected to row `0`) and `BOT` (connected to row `row - 1`).
3. The first day `d` (moving backwards) when `find(TOP) === find(BOT)` is the last day a top-to-bottom land path exists.

```mermaid
flowchart TD
    A["Start all water, d = n - 1 down to 0"] --> B["Mark cells[d] as land"]
    B --> C["Union with 4 land neighbors + TOP/BOT if boundary"]
    C --> D{"find(TOP) == find(BOT)?"}
    D -- Yes --> E["Return d"]
    D -- No --> A
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(R \cdot C \cdot \alpha(R \cdot C))$ | Each cell is activated once and checks at most 4 neighbors. |
| **Space Complexity** | $O(R \cdot C)$ | Flat `Int32Array` DSU arrays and `Uint8Array` land mask. |

---

## 4. Edge Cases & Boundary Conditions
- Day `0` always allows crossing (`return 0` fallback); day `N` never allows crossing.
- Narrow `2 x 2` grids where first flooded column blocks crossing.
- Iterative path-halving `find` avoids recursion stack overflow on `20,000` cells.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/lastDayWhereYouCanStillCross.js
```
