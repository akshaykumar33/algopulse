# Count Good Triplets in an Array (LeetCode LC-2179)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2179](https://leetcode.com/problems/count-good-triplets-in-an-array/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `countGoodTripletsInAnArray.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Coordinate Mapping to Increasing Triplets:** Let `pos2[v]` be the index of value `v` in `nums2`, and define `a[i] = pos2[nums1[i]]`. A good triplet `(x, y, z)` maps bijectively to `i < j < k` with `a[i] < a[j] < a[k]`.
2. **Fix Middle Element + Single Fenwick Tree:** At index `j` with `p = a[j]`, `leftSmaller = query(p)` counts `i < j` with `a[i] < p`. Since all `0..n-1` values are distinct, among the `n - 1 - p` total elements larger than `p`, `j - leftSmaller` appeared before `j`, so `rightLarger = (n - 1 - p) - (j - leftSmaller)`.
3. **Safe Integer Bound:** Maximum triplets $\binom{10^5}{3} \approx 1.67 \cdot 10^{14} < 2^{53} - 1$, safe in plain JS `Number`.

```mermaid
flowchart TD
    A["Build pos2 lookup from nums2"] --> B["Initialize Fenwick tree bit[n+1]"]
    B --> C["For j = 0..n-1, let p = pos2[nums1[j]]"]
    C --> D["leftSmaller = query(p)"]
    D --> E["rightLarger = (n - 1 - p) - (j - leftSmaller)"]
    E --> F["ans += leftSmaller * rightLarger; add(p)"]
    F --> C
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant P as Mapped Stream a[j]
    participant BIT as Fenwick Tree
    loop j = 0 to n-1
        P->>BIT: Query count of elements < p
        BIT-->>P: Return leftSmaller
        P->>P: rightLarger = (n - 1 - p) - (j - leftSmaller)
        P->>P: ans += leftSmaller * rightLarger
        P->>BIT: Insert p into BIT
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log N)$ | One Fenwick query and one update per element. |
| **Space Complexity** | $O(N)$ | `pos2` and `bit` `Int32Array`s of size $N$ and $N+1$. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Identical permutations (`nums1 == nums2`): returns $\binom{n}{3}$.
- Reversed permutations: `leftSmaller` or `rightLarger` is always `0`, returning `0`.
- $N = 3$ minimum length.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/countGoodTripletsInAnArray.js
```
