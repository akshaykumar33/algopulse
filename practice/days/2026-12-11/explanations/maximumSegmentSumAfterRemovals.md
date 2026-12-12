# Maximum Segment Sum After Removals (LeetCode LC-2382)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2382](https://leetcode.com/problems/maximum-segment-sum-after-removals/)
- **Difficulty:** Hard
- **Tags:** Disjoint Set Union (DSU), Offline Processing
- **Solution File:** `maximumSegmentSumAfterRemovals.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Reverse Time Transformation:** Removing elements splits segments, which is awkward to maintain directly. Reversing `removeQueries` turns removals into *insertions* that merge adjacent active segments via DSU.
2. **Running Maximum:** Start with an empty array (`best = 0`). Moving from `i = n - 1` down to `0`, record `ans[i] = best`, then activate `idx = removeQueries[i]` with sum `nums[idx]` and union it with active neighbors `idx - 1` and `idx + 1`, updating `best`.

```mermaid
flowchart TD
    A[Initialize DSU, active = 0, best = 0] --> B[Iterate i from n-1 down to 0]
    B --> C[Set ans i = best]
    C --> D[Activate idx = removeQueries i with sum nums idx]
    D --> E[Union with active idx-1 and idx+1]
    E --> F[Update best = max best, segSum root]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \cdot \alpha(N))$ | Path-halving DSU unions at most $2N$ times across the reverse pass. |
| **Space Complexity** | $O(N)$ | Typed arrays `parent`, `active`, and `Float64Array` `segSum`. |

---

## 4. Edge Cases & Boundary Conditions
- **Numeric safety:** Max segment sum is $10^5 \cdot 10^9 = 10^{14} < 2^{53} - 1$, stored exactly in `Float64Array` (unlike `Int32Array`, which would overflow).
- **Last answer:** `ans[n - 1]` is always `0` since all elements have been removed.

---

## 5. Idiomatic Implementation
Reference: `solutions/maximumSegmentSumAfterRemovals.js`
