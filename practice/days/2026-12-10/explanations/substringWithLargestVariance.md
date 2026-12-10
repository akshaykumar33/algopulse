# Substring With Largest Variance (LeetCode LC-2272)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2272](https://leetcode.com/problems/substring-with-largest-variance/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `substringWithLargestVariance.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Pairwise Reduction:** Fixing an ordered pair `(major, minor)` of distinct characters reduces the problem to finding a contiguous subarray with maximum `(count(major) - count(minor))` containing at least one `minor`.
2. **Exact Prefix Tracking:** Maintain `diff = count(major) - count(minor)`, `minAll` (minimum `diff` over all prefixes so far), and `minValid` (minimum `diff` strictly before the most recent `minor`). Updating `minValid = minAll` upon seeing `minor` enforces the constraint that at least one `minor` lies inside `[l + 1, r]`.
3. **Sparse Merge Optimization:** Pre-indexing character positions into 26 lists and two-pointer merging `(pos[major], pos[minor])` bounds total work across all 650 pairs to $O(26 \cdot N)$.

```mermaid
flowchart TD
    A["Pre-index 26 character position lists"] --> B["Iterate major character a (skip if len - 1 <= ans)"]
    B --> C["Iterate minor character b != a"]
    C --> D["Two-pointer merge of pos[a] and pos[b]"]
    D --> E{"Next char is a or b?"}
    E -- "major a" --> F["diff++, update ans if minValid < Inf"]
    E -- "minor b" --> G["minValid = minAll, diff--, update ans and minAll"]
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant S as Position Lists
    participant M as Merge Walker
    participant T as Diff Tracker
    S->>M: Stream sorted indices of (a, b)
    loop While indices remain
        alt Next index is major a
            M->>T: diff++
            T-->>M: ans = max(ans, diff - minValid)
        else Next index is minor b
            M->>T: minValid = minAll, diff--
            T-->>M: ans = max(ans, diff - minValid), minAll = min(minAll, diff)
        end
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(\Sigma \cdot N)$ ($\Sigma = 26$) | Each position in `s` participates in at most $2 \cdot 25$ merges across all `(major, minor)` pairs. |
| **Space Complexity** | $O(N + \Sigma)$ | Stores character index lists totaling $N$ integers. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Single-character string or all identical characters: `minValid` stays `Infinity` or `a` never pairs with distinct `b`, returning `0`.
- String like `"baa"` where the sole `minor` occurs before all `major`s: keeping `minValid` across the prefix ensures `"baa"` is never reset away.
- All distinct characters (`"abcde"`): every pair has at most one `a` and one `b`, yielding variance `0`.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/substringWithLargestVariance.js
```
