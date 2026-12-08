# Chef On Island (CodeChef CC-CCISLAND)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CCISLAND](https://www.codechef.com/problems/CCISLAND)
- **Difficulty / Rating:** 878
- **Tags:** codechef
- **Solution File:** `chefOnIsland.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Check if `x` food and `y` water suffice for `D` days at `xr`, `yr` daily consumption.

### Key Observations
1. Minimum days sustainable is $\min(\lfloor x / x_r \rfloor, \lfloor y / y_r \rfloor)$, equivalent cleanly without division rounding error to `d * xr <= x && d * yr <= y`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Read x, y, xr, yr, d"]
    B --> C["Check d * xr <= x && d * yr <= y"]
    C --> D["Output YES or NO"]
```

---

## 3. Complexity
- **Time Complexity:** $O(1)$ per test case
- **Space Complexity:** $O(1)$

---

## 4. Edge Cases & Boundary Conditions
- Exact equality `d * xr === x` passes (`YES`)
- Boundary when one resource runs out before `D`

---

## 5. Reference Implementation
- Practice solution: [solutions/chefOnIsland.js](../solutions/chefOnIsland.js)
- Standalone mirror: [`solutions/chefOnIsland.js`](../../../../solutions/chefOnIsland.js)
