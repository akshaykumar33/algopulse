# Find the Longest Valid Obstacle Course at Each Position (LeetCode LC-1964)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1964](https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `findTheLongestValidObstacleCourseAtEachPosition.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **LNDS at Every Prefix:** The problem asks for the length of the Longest Non-Decreasing Subsequence ending at each index `i`.
2. **Patience Sorting (`upper_bound`):** Maintain `tails[len - 1]` as the smallest possible ending value of a non-decreasing subsequence of length `len`. Using `tails[mid] <= x` (upper bound) allows equal elements to extend a subsequence.
3. **Per-Index Answer:** When `x` is placed at `tails[lo]`, the longest non-decreasing course ending at `i` has length `lo + 1`.

```mermaid
flowchart TD
    A["Initialize empty tails array"] --> B["For each obstacle x at index i"]
    B --> C["Binary search first index lo where tails[lo] > x"]
    C --> D["Set tails[lo] = x, ans[i] = lo + 1"]
    D --> B
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant O as obstacles[i]
    participant T as tails[]
    participant A as ans[]
    loop i = 0 to n-1
        O->>T: Upper-bound binary search for > x
        T-->>O: Return insertion index lo
        O->>T: tails[lo] = x
        O->>A: ans[i] = lo + 1
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log N)$ | Each of the $N$ obstacles performs one binary search on `tails`. |
| **Space Complexity** | $O(N)$ | `tails` and `ans` arrays of size at most $N$. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Duplicate heights (`[2, 2, 1]`): `tails[mid] <= x` ensures equal heights extend the course (`[1, 2, 1]`).
- Strictly decreasing input: `tails[0]` keeps shrinking, every `ans[i]` is `1`.
- $N = 1$: returns `[1]`.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/findTheLongestValidObstacleCourseAtEachPosition.js
```
