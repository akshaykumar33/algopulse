# Minimum XOR Sum of Two Arrays (LeetCode LC-1879)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1879](https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/)
- **Difficulty:** Hard
- **Tags:** algorithms
- **Solution File:** `minimumXORSumOfTwoArrays.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Since $n \le 14$, represent the subset of used elements from `nums2` as a bitmask `mask` of length $n$.
2. The number of set bits `popcount(mask)` uniquely determines the index $i$ in `nums1` being paired next.
3. Iterating `mask` from $0$ to $2^n - 2$ and relaxing `mask | (1 << j)` fills `dp` cleanly in `Float64Array`.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Rationale |
|---|:---:|---|
| **Time Complexity** | $O(N \cdot 2^N)$ | Matches optimal algorithmic bound for constraints. |
| **Space Complexity** | $O(2^N)$ | Preallocated typed buffers / minimal auxiliary state. |
| **Recursion Depth** | $O(1)$ (iterative) | Safe against call-stack overflow under max constraints. |

---

## 4. Edge Cases & Boundary Conditions
- Minimum $n = 1$ and maximum $n = 14$ ($2^{14} = 16384$ states).
- All zeros or identical arrays (`minimumXORSum = 0`).
- Values up to $10^7$ summed $14$ times (max sum $< 3 \cdot 10^8$, exact in JS `Number`).

---

## 5. Implementation Reference
- Solution: [`minimumXORSumOfTwoArrays.js`](../solutions/minimumXORSumOfTwoArrays.js)
- Tests: [`minimumXORSumOfTwoArrays.json`](../tests/minimumXORSumOfTwoArrays.json)
