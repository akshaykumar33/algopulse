# Sum of Subsequence Widths (LeetCode LC-891)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-891](https://leetcode.com/problems/sum-of-subsequence-widths/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `sumOfSubsequenceWidths.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Order Independence:** Subsequence width `max - min` depends only on the multiset of chosen elements, not their original order, so sorting `nums` leaves the answer invariant.
2. **Contribution by Rank:** In sorted order, `nums[i]` is the maximum of $2^i$ subsequences (choosing any subset of `[0..i-1]`) and the minimum of $2^{n - 1 - i}$ subsequences (choosing any subset of `[i+1..n-1]`).
3. **Symmetric Pairing:** Combining the two sums gives $\sum_{i=0}^{n-1} (\text{sorted}[i] - \text{sorted}[n-1-i]) \cdot 2^i \pmod{10^9 + 7}$, where each term magnitude is $\le 10^5 \cdot 10^9 = 10^{14} \ll 2^{53} - 1$.

```mermaid
flowchart TD
    A["Copy and sort nums ascending"] --> B["Initialize ans = 0, p = 1 (2^0 mod 1e9+7)"]
    B --> C["Loop i = 0..n-1"]
    C --> D["ans = (ans + (sorted[i] - sorted[n-1-i]) * p) % MOD"]
    D --> E["p = (p * 2) % MOD"]
    E --> C
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant S as Sorted Array
    participant Acc as Width Accumulator
    S->>Acc: Sort copy numerically ascending
    loop i = 0 to n-1
        S->>Acc: Pass (sorted[i] - sorted[n-1-i]) and p = 2^i
        Acc->>Acc: ans = (ans + diff * p) % MOD
    end
    Acc-->>S: Return (ans + MOD) % MOD
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \log N)$ | Sorting dominates; the contribution pass is $O(N)$. |
| **Space Complexity** | $O(N)$ | Sorted copy of `nums` avoids mutating the caller input. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- Single element (`n = 1`): `(sorted[0] - sorted[0]) * 1 = 0`.
- Duplicate elements: sorting keeps duplicates adjacent and each index rank counts distinct index subsets accurately.
- Negative intermediate `ans` from subtraction: `(ans + MOD) % MOD` normalizes to `[0, MOD - 1]`.

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/sumOfSubsequenceWidths.js
```
