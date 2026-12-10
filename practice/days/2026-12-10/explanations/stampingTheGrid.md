# Stamping the Grid (LeetCode LC-2132)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2132](https://leetcode.com/problems/stamping-the-grid/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `stampingTheGrid.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **2D Prefix Sum Feasibility:** A stamp of size $H \times W$ can be placed with top-left $(r, c)$ iff the submatrix `[r..r+H-1][c..c+W-1]` contains zero occupied (`1`) cells, checked in $O(1)$ via a 2D prefix sum.
2. **Greedy Stamp Placement:** Placing *every* valid stamp is always optimal because stamps may overlap and never hurt empty cells.
3. **2D Difference Array Verification:** Recording `+1` over `[r..r+H-1][c..c+W-1]` in a flat `Int32Array` 2D difference table and taking prefix sums checks whether every empty (`0`) cell has coverage `> 0`.

```mermaid
flowchart TD
    A["Build flat 2D prefix sum pref over grid"] --> B["Check every valid top-left (r, c) with r+H <= m, c+W <= n"]
    B --> C{"Submatrix sum == 0?"}
    C -- Yes --> D["Add +1 to 2D diff array on [r..r+H-1][c..c+W-1]"]
    C -- No --> B
    D --> B
    B --> E["Prefix-sum diff and verify every grid[r][c] == 0 has cover > 0"]
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant G as Grid (m x n)
    participant P as 2D Prefix Sum
    participant D as 2D Diff Array
    G->>P: Compute obstacle counts
    loop All valid top-left (r, c)
        P->>D: If submatrix obstacles == 0, stamp +1 rectangle
    end
    D->>G: Accumulate 2D prefix sum; fail if any '0' cell has coverage 0
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(m \cdot n)$ | Three linear-in-cells passes using flat `Int32Array`s. |
| **Space Complexity** | $O(m \cdot n)$ | Flat `(m+1)*(n+1)` and `(m+2)*(n+2)` `Int32Array` buffers. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Stamp larger than grid (`H > m` or `W > n`): valid iff there are zero empty (`0`) cells.
- Extreme aspect ratios (`100000 x 2`): flat typed arrays avoid $10^5$ JS array allocations.
- All cells occupied (`1`): immediately returns `true`.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/stampingTheGrid.js
```
