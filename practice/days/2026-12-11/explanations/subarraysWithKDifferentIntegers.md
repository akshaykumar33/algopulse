# Subarrays with K Different Integers (LeetCode LC-992)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-992](https://leetcode.com/problems/subarrays-with-k-different-integers/)
- **Difficulty:** Hard
- **Tags:** Sliding Window, Two Pointers
- **Solution File:** `subarraysWithKDifferentIntegers.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Exact-to-AtMost Reduction:** The count of subarrays with *exactly* $k$ distinct values equals `atMost(k) - atMost(k - 1)`.
2. **Monotonic Window:** For a fixed right endpoint $r$, the minimum left endpoint $l$ with $\le \text{limit}$ distinct integers moves monotonically non-decreasingly, adding `r - l + 1` valid subarrays ending at $r$.
3. **Flat Frequency Array:** Since $1 \le \text{nums}[i] \le N$, an `Int32Array(n + 1)` tracks frequencies with zero hash overhead.

```mermaid
flowchart TD
    A[Compute atMost k] --> B[Compute atMost k - 1]
    B --> C[Return atMost k - atMost k - 1]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Two linear sliding-window passes; each pointer advances at most $N$ times. |
| **Space Complexity** | $O(N)$ | `Int32Array(n + 1)` frequency counter. |

---

## 4. Edge Cases & Boundary Conditions
- **$k = 1$:** `atMost(0)` returns `0` immediately, so result is `atMost(1)`.
- **Numeric safety:** Total subarrays $\le N(N+1)/2 \approx 2 \cdot 10^8$, safe integer.

---

## 5. Idiomatic Implementation
Reference: `solutions/subarraysWithKDifferentIntegers.js`
