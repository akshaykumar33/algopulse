# Count Subarrays With Score Less Than K (LeetCode LC-2302)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-2302](https://leetcode.com/problems/count-subarrays-with-score-less-than-k/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `countSubarraysWithScoreLessThanK.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Monotonic Window Score:** Because every element is positive (`nums[i] >= 1`), both `sum` and `length` strictly increase when expanding right and decrease when shrinking left.
2. **Sliding Window Counting:** For each right endpoint `r`, advance `left` until `sum * (r - left + 1) < k`. Every suffix `[j..r]` with `left <= j <= r` is valid, contributing `r - left + 1` subarrays.
3. **Numeric Range Safety:** Max `sum <= 10^{10}` and max `sum * len <= 10^{15} < 2^{53} - 1`; max answer $\approx 5 \cdot 10^9$ fits cleanly in plain JS `Number`.

```mermaid
flowchart TD
    A["left = 0, sum = 0, ans = 0"] --> B["Loop right = 0..n-1: sum += nums[right]"]
    B --> C{"left <= right and sum * (right - left + 1) >= k?"}
    C -- Yes --> D["sum -= nums[left], left++"]
    D --> C
    C -- No --> E["ans += right - left + 1"]
    E --> B
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant R as Right Pointer
    participant W as Window [left..right]
    participant L as Left Pointer
    loop right = 0 to n-1
        R->>W: Add nums[right] to sum
        loop While score >= k
            W->>L: Subtract nums[left], left++
        end
        W-->>R: ans += right - left + 1
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N)$ | Both `left` and `right` pointers traverse the array at most once. |
| **Space Complexity** | $O(1)$ | Constant scalar accumulators only. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Single element $\ge k$: inner loop advances `left` past `right`, contributing `0`.
- Exact tie `sum * len === k`: strictly less than `k` required, so window must shrink.
- $k = 10^{15}$ with maximal array: `10^{10} * 10^5 = 10^{15}` stays within JS safe integers.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/countSubarraysWithScoreLessThanK.js
```
