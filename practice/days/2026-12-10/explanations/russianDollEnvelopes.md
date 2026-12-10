# Russian Doll Envelopes (LeetCode LC-354)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-354](https://leetcode.com/problems/russian-doll-envelopes/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `russianDollEnvelopes.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **2D-to-1D Reduction:** Sort envelopes by width `w` ascending, breaking ties by height `h` *descending*.
2. **Why Descending Tie-Break:** Two envelopes with equal width cannot nest inside each other. Descending height prevents selecting more than one envelope of the same width in a strictly increasing subsequence of heights.
3. **Patience Sorting LIS:** Run binary-search LIS (`tails[mid] < h`, `lower_bound`) on the sorted heights.

```mermaid
flowchart TD
    A["Sort envelopes by w asc, then h desc"] --> B["Initialize empty tails array"]
    B --> C["For each height h in sorted order"]
    C --> D["Binary search first index lo with tails[lo] >= h"]
    D --> E["Set tails[lo] = h"]
    E --> C
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant E as Envelopes
    participant S as Sort (w asc, h desc)
    participant T as LIS tails[]
    E->>S: Sort copy
    loop Each envelope [w, h]
        S->>T: Lower-bound binary search for >= h
        T->>T: Replace tails[lo] = h (or extend)
    end
    T-->>E: Return tails.length
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log N)$ | Sorting takes $O(N \log N)$ and patience-sorting LIS takes $O(N \log N)$. |
| **Space Complexity** | $O(N)$ | Sorted copy and `tails` array of length at most $N$. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Identical envelopes (`[[1,1],[1,1],[1,1]]`): strictly `<` in binary search keeps `tails.length = 1`.
- Same width, increasing input heights (`[[2,1],[2,5]]`): descending tie-break orders `[2,5]` before `[2,1]` so only `1` can be picked.
- $N = 1$: returns `1`.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/russianDollEnvelopes.js
```
