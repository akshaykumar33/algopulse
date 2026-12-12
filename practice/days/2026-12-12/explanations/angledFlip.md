# [CC-AFLIP — Angled Flip](https://www.codechef.com/problems/AFLIP)

**Platform:** CodeChef | **Rating / Difficulty:** 1835 | **Tags:** codechef

## 1. Intuition & Core Invariant
Flipping any contiguous square submatrix across its main diagonal or antidiagonal preserves $(i + j) \bmod 2$. When $N = 1$ or $M = 1$, no non-trivial flip exists, so $A$ must equal $B$ identically. When $N, M \ge 2$, flipping $2 \times 2$ submatrices swaps adjacent diagonal/antidiagonal pairs, generating all permutations on each parity class independently.

## 2. Algorithm Walkthrough
1. If $N = 1$ or $M = 1$, verify $A_{i,j} = B_{i,j}$ for all cells.
2. Otherwise partition $A$ and $B$ into even $(i+j)$ and odd $(i+j)$ arrays in `Int32Array`.
3. Sort both pairs numerically via `TypedArray.prototype.sort()` and check equality.

## 3. Complexity
- **Time Complexity:** $O(NM \log(NM))$ per test case.
- **Space Complexity:** $O(NM)$.

## 4. Reference Solution
See [angledFlip.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/angledFlip.js).
