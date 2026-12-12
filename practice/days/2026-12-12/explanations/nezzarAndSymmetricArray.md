# [1478C — Nezzar and Symmetric Array](https://codeforces.com/problemset/problem/1478/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** implementation, math, sortings

## 1. Intuition & Core Invariant
If $a$ consists of $\pm v_1, \dots, \pm v_n$ with $0 < v_1 < \dots < v_n$, then $d(v_k) = d(-v_k)$ and:
$$d(v_k) = \sum_{j=1}^k 2v_k + \sum_{j=k+1}^n 2v_j = 2k v_k + 2\sum_{j=k+1}^n v_j.$$
Thus $d$ sorted must consist of $n$ strictly increasing pairs of equal even integers $e_1 < e_2 < \dots < e_n$. Solving top-down from $k = n$ down to $1$ uniquely gives $v_k = \frac{e_k - 2\sum_{j=k+1}^n v_j}{2k}$, which must be a positive integer strictly smaller than $v_{k+1}$.

## 2. Algorithm Walkthrough
1. Sort $d$ of length $2n$ in a `Float64Array` (since $d_i \le 10^{12}$).
2. Verify that `d[2i] === d[2i + 1]`, `d[2i]` is even, and consecutive pairs are strictly increasing.
3. Reconstruct $v_n, \dots, v_1$ from top down, verifying divisibility by $2k$, $v_k > 0$, and $v_k < v_{k+1}$.

## 3. Complexity
- **Time Complexity:** $O(n \log n)$ per test case, $O(\sum n \log n)$ total.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See [nezzarAndSymmetricArray.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/nezzarAndSymmetricArray.js).
