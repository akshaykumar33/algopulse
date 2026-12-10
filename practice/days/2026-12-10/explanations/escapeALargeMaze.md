# Escape a Large Maze (LeetCode LC-1036)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1036](https://leetcode.com/problems/escape-a-large-maze/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `escapeALargeMaze.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Isoperimetric Enclosure Bound:** With $B = |\text{blocked}| \le 200$, the maximum grid area enclosed against two grid boundaries (a triangular corner) is $\frac{B(B - 1)}{2} \le 19{,}900$.
2. **Bidirectional Escape Check:** If BFS from `source` visits strictly more than $\frac{B(B-1)}{2}$ cells (or reaches `target`), `source` is not trapped. Running the symmetric check from `target` proves both endpoints lie in the unbounded component (or the same enclosed component).
3. **Coordinate Packing:** Encoding `(x, y)` as `x * 1_000_000 + y` gives a unique safe integer key under $10^{12} < 2^{53} - 1$.

```mermaid
flowchart TD
    A{"blocked.length < 2?"} -- Yes --> B["Return true"]
    A -- No --> C["Run bounded BFS from source (limit = B*(B-1)/2)"]
    C --> D{"Result?"}
    D -- "Reached target" --> E["Return true"]
    D -- "Blocked / Enclosed" --> F["Return false"]
    D -- "Escaped (> maxArea)" --> G["Run bounded BFS from target"]
    G --> H["Return true iff target also escapes or reaches source"]
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant S as Source BFS
    participant T as Target BFS
    S->>S: Expand via index-pointer queue until target or > B*(B-1)/2 cells
    alt Target reached
        S-->>T: Return true immediately
    else Enclosed (queue exhausted <= maxArea)
        S-->>T: Return false immediately
    else Escaped
        S->>T: Verify target is also unenclosed
        T-->>S: Return result != enclosed
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(B^2)$ | Each of the two bounded BFS runs visits at most $\frac{B(B-1)}{2} + 1 \le 19{,}901$ cells. |
| **Space Complexity** | $O(B^2)$ | Visited `Set` and queue store at most $O(B^2)$ packed coordinates. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- `blocked.length < 2`: impossible to enclose any cell on a $10^6 \times 10^6$ grid -> immediately `true`.
- Both `source` and `target` trapped inside the *same* small enclosure: the first BFS hits `target` and returns `true`.
- Corner diagonal of 200 cells trapping `source` or `target`: `vis.size` caps at `19900 <= maxArea` and returns `false`.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/escapeALargeMaze.js
```
