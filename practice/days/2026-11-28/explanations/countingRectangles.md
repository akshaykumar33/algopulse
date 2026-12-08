# Counting Rectangles (Codeforces 1722E)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1722E](https://codeforces.com/problemset/problem/1722/E)
- **Difficulty / Rating:** 1600
- **Tags:** brute force, data structures, dp, implementation
- **Solution File:** `countingRectangles.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Algorithm
For each query `[hs, ws, hb, wb]`, sum areas of rectangles strictly inside `(hs..hb, ws..wb)`.

### Key Observations
1. Because $1 \le h_i, w_i \le 1000$, accumulate each rectangle area `h * w` into cell `(h, w)` of a flat `1002 x 1002` `Float64Array` grid.
2. Build 2D prefix sums in $O(1000^2)$ once per test case, and answer each query via inclusion-exclusion over `[hs+1..hb-1] x [ws+1..wb-1]` in $O(1)$.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Bucket areas h*w into 1002x1002 Float64Array"]
    B --> C["Compute 2D prefix sum grid"]
    C --> D["Answer strict-inequality queries in O(1) via inclusion-exclusion"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N + Q + S^2)$ with $S = 1000$
- **Space Complexity:** $O(S^2)$ reused across test cases

---

## 4. Edge Cases & Boundary Conditions
- Strict inequalities `<` require shrinking query box to `[hs+1..hb-1, ws+1..wb-1]`
- `hb <= hs + 1` or `wb <= ws + 1` yields `0` cleanly
- `Float64Array` holds total areas > $2^{31}$ safely

---

## 5. Reference Implementation
- Practice solution: [solutions/countingRectangles.js](../solutions/countingRectangles.js)
- Standalone mirror: [`solutions/countingRectangles.js`](../../../../solutions/countingRectangles.js)
