# Fenwick Iterations (CodeChef CC-FENWITER)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-FENWITER](https://www.codechef.com/problems/FENWITER)
- **Difficulty / Rating:** 1820
- **Tags:** codechef, bitmasks, strings, math
- **Solution File:** `fenwickIterations.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Bitwise Step Behavior:** Each step maps $i \mapsto (i \& (i + 1)) - 1$. In binary, $i \& (i + 1)$ clears all trailing `1` bits; subtracting `1` borrows from the rightmost remaining `1` bit to the left of the rightmost `0` bit, turning that `1` to `0` and all bits to its right to `1`s.
2. **Exact Formula:** Let $\text{ones}(L)$ be the total number of `'1'` bits in $L$ and $t$ be the number of trailing `'1'` bits in $L$.
   - If $t = \text{ones}(L)$ (all active bits are trailing `1`s, so $L = 2^k - 1$), $(L \& (L + 1)) - 1 = -1$ immediately in $1$ access.
   - Otherwise, each of the $\text{ones}(L) - t$ `'1'` bits to the left of the rightmost `'0'` is cleared one per step, leaving $2^k - 1$ for one final access: $\text{ones}(L) - t + 1$ accesses total.
3. **Run-Length Trailing `1`s:** Compute $\text{ones}(L) = \text{ones}(L_1) + N \cdot \text{ones}(L_2) + \text{ones}(L_3)$, and compute $t$ from right to left across $L_3$, $L_2^N$, and $L_1$ without materializing the string of length $10^9$.

```mermaid
flowchart TD
    A[Count ones in L1, L2, L3 -> totalOnes] --> B[Count trailing 1s in L3]
    B --> C{L3 all 1s?}
    C -- No --> D[t = t3]
    C -- Yes --> E[Extend trailing 1s into L2 and L1 if L2 all 1s]
    D --> F[Output totalOnes - t + 1]
    E --> F
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(|L_1| + |L_2| + |L_3|)$ | Never expands $L_2$ $N$ times. |
| **Space Complexity** | $O(|L_1| + |L_2| + |L_3|)$ | Only stores the three input strings. |

## 4. Edge Cases & Boundary Conditions
- **All `1`s across `L3` and `L2`:** Handled cleanly by adding `n * l2.length + trailingOnes(l1)`.
- **Leading `0`s in `L1`:** Contribute `0` to `totalOnes` and `0` to `t`, preserving exact count.
