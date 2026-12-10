# Maximum Subrectangle (Codeforces 1060C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1060C](https://codeforces.com/problemset/problem/1060/C)
- **Difficulty / Rating:** 1600
- **Tags:** binary search, implementation, two pointers
- **Solution File:** `maximumSubrectangle.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Separable Rectangular Sum:** Every subrectangle $[x_1, x_2] \times [y_1, y_2]$ of $c_{i,j} = a_i b_j$ has sum
   $$\sum_{i=x_1}^{x_2}\sum_{j=y_1}^{y_2} a_i b_j = \left(\sum_{i=x_1}^{x_2} a_i\right)\left(\sum_{j=y_1}^{y_2} b_j\right).$$
2. **Minimum Subarray Sum per Length:** To maximize area $L \cdot R$ subject to the product being $\le x$, for a fixed row span $L$ and column span $R$ we only ever need the minimum subarray sum `minA[L]` of length $L$ in $a$ and `minB[R]` of length $R$ in $b$.
3. **Monotonicity & Two Pointers:** Because all $a_i, b_j \ge 1$, both `minA[1..n]` and `minB[1..m]` are strictly increasing. As $L$ increases from $1$ to $n$, the largest valid $R$ such that `minA[L] * minB[R] <= x` monotonically decreases, allowing an $O(n + m)$ two-pointer sweep.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n^2 + m^2)$ | Enumerating all subarrays of $a$ and $b$ takes $O(n^2 + m^2)$; the two-pointer pass takes $O(n + m)$. |
| **Space Complexity** | $O(n + m)$ | Prefix sum arrays and `minA`, `minB` arrays of size $n + 1$ and $m + 1$. |

---

## 4. Edge Cases & Boundary Conditions
- **No valid cell:** When $\min(a) \cdot \min(b) > x$, `j` drops to `0` for all `i`, returning `0`.
- **Single element ($n=1, m=1$):** Handled directly with length `1`.
- **Numeric safety:** Maximum subarray sum is $2000 \cdot 2000 = 4 \cdot 10^6$, and maximum product is $1.6 \cdot 10^{13} \ll 2^{53} - 1$, safely fitting in plain JS `Number`.
