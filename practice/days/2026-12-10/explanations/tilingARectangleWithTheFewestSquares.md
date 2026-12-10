# Tiling a Rectangle with the Fewest Squares (LeetCode LC-1240)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1240](https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `tilingARectangleWithTheFewestSquares.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Skyline Profile Representation:** Represent the covered region from the bottom up by an array `heights[0..m-1]` of filled column heights.
2. **Canonical Lowest-Leftmost Cell:** Any valid tiling must cover the first minimum-height column cell `(idx, minH)`. Its covering square cannot extend left of `idx` or below `minH`, so its bottom-left corner is uniquely forced at `(idx, minH)`.
3. **Largest-First Branch-and-Bound:** Trying `side` from `maxW` down to `1` finds tight upper bounds rapidly and prunes any branch with `cnt >= best`.

```mermaid
flowchart TD
    A["Normalize n <= m; heights[0..m-1] = 0; best = n * m"] --> B{"cnt >= best?"}
    B -- Yes --> C["Prune branch"]
    B -- No --> D["Find leftmost column idx with minimum height minH"]
    D --> E{"minH == n?"}
    E -- Yes --> F["best = cnt, return"]
    E -- No --> G["Compute maxW contiguous columns == minH (capped by n - minH)"]
    G --> H["Try side = maxW down to 1, recurse, backtrack"]
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant DFS as Skyline DFS
    participant H as heights[0..m-1]
    DFS->>H: Locate leftmost minH at idx
    alt minH == n
        DFS->>DFS: Update best = cnt
    else Uncovered cells remain
        DFS->>H: Try side = maxW..1 at idx
        H->>DFS: Recurse(cnt + 1), then restore heights
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | Exponential in $m$, bounded $< 20\text{ ms}$ for $n, m \le 13$ | Branch-and-bound with largest-square-first ordering prunes almost the entire search tree for $n, m \le 13$. |
| **Space Complexity** | $O(\max(n, m))$ | Single `Int32Array(m)` mutated and restored in-place, recursion depth $\le n \cdot m$. |
| **Recursion Depth** | $O(n \cdot m)$ worst-case stack depth (practically $\le 13$). | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Square input (`n === m`): immediate $O(1)$ return `1`.
- Non-greedy optimal packing (`11 x 13`): finds the 6-square asymmetric tiling (where greedy gives 8).
- Symmetry (`n > m`): swapping `n` and `m` keeps the skyline narrower ($\min(n, m)$ columns).

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/tilingARectangleWithTheFewestSquares.js
```
