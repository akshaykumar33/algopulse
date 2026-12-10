# Kth Smallest Number in Multiplication Table (LeetCode LC-668)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-668](https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `kthSmallestNumberInMultiplicationTable.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Monotonic Counting Predicate:** The count of entries $\le x$ in the $m \times n$ multiplication table is $f(x) = \sum_{i=1}^{m} \min(n, \lfloor x / i \rfloor)$, which is non-decreasing in $x$.
2. **Binary Search on Value:** Searching $x \in [1, m \cdot n]$ for the smallest $x$ with $f(x) \ge k$ guarantees that $x$ actually appears in the table.
3. **Dimension Swap:** Swapping so $m \le n$ reduces each count evaluation to $\min(m, n) \le 30{,}000$ iterations.

```mermaid
flowchart TD
    A["Swap m, n if m > n; set lo = 1, hi = m * n"] --> B{"lo < hi?"}
    B -- No --> C["Return lo"]
    B -- Yes --> D["mid = floor((lo + hi) / 2)"]
    D --> E["Compute cnt = sum_{i=1..m} min(n, floor(mid / i))"]
    E --> F{"cnt >= k?"}
    F -- Yes --> G["hi = mid"]
    F -- No --> H["lo = mid + 1"]
    G --> B
    H --> B
```

---

## 3. Visual Step-by-Step Walkthrough
### State Progression Matrix
Tracing state transitions on a representative input:

```mermaid
sequenceDiagram
    participant BS as Binary Search [1..m*n]
    participant C as Row Counter (1..m)
    loop While lo < hi
        BS->>C: Evaluate mid = floor((lo + hi)/2)
        C-->>BS: Return count of products <= mid
        alt count >= k
            BS->>BS: hi = mid
        else count < k
            BS->>BS: lo = mid + 1
        end
    end
```

---

## 4. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(\min(m, n) \log(m \cdot n))$ | At most $30$ binary search steps, each summing $\le 30{,}000$ row contributions. |
| **Space Complexity** | $O(1)$ | Constant scalar variables only. |
| **Recursion Depth** | $O(1)$ | Iterative execution or bounded stack depth. |

---

## 5. Edge Cases & Boundary Conditions
- $m = 1$ or $n = 1$: smallest element is $k$.
- Duplicate products in table: binary search finds the exact minimum value with $\ge k$ entries $\le x$, which must exist in the table.
- Maximum product $m \cdot n = 9 \cdot 10^8$ fits safely in standard JS `Number` (use `Math.floor` rather than `>> 1` for sums $> 2^{31}-1$ if needed, though $9\cdot 10^8 < 2^{31}$).

---

## 6. Idiomatic Implementation
```javascript
// Reference: solutions/kthSmallestNumberInMultiplicationTable.js
```
