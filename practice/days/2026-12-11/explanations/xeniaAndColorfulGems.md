# [1336B — Xenia and Colorful Gems](https://codeforces.com/problemset/problem/1336/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, greedy, math, sortings, two pointers

## 1. Intuition & Core Invariant
In any optimal triple, the three chosen weights satisfy $a \le b \le c$ for one of the $3! = 6$ color orderings. For a fixed middle element $b$, $(b-a)^2 + (c-b)^2 + (c-a)^2$ is minimized by choosing the largest $a \le b$ and the smallest $c \ge b$. Since weights reach $10^9$, squared differences reach $\sim 2 \cdot 10^{18}$ and require `BigInt`.

## 2. Algorithm Walkthrough
1. Sort all three weight arrays ascending.
2. Test all 6 permutations `(A, B, C)` of `(r, g, b)`.
3. For each permutation, sweep `b` across `B` with two monotonic pointers `ia` (largest `A[ia] <= b`) and `ic` (smallest `C[ic] >= b`), updating the minimum `BigInt` cost.

## 3. Complexity
- **Time Complexity:** $O(n_r \log n_r + n_g \log n_g + n_b \log n_b)$.
- **Space Complexity:** $O(n_r + n_g + n_b)$.

## 4. Reference Solution
See `solutions/xeniaAndColorfulGems.js`.
