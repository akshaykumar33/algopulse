# [1684D — Traps](https://codeforces.com/problemset/problem/1684/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** constructive algorithms, greedy, sortings

## 1. Intuition & Core Invariant
If we jump over a subset $S$ of $m \le k$ traps (1-indexed), we avoid $\sum_{s \in S} a_s$ base damage, each jumped trap $s$ adds $+1$ bonus damage to the $(n - s)$ traps after it, and the $\binom{m}{2}$ pairs inside $S$ do not suffer bonus damage from each other:
$$\text{Damage}(S) = \sum_{i=1}^n a_i + \sum_{s \in S} (n - s - a_s) - \frac{m(m - 1)}{2}.$$
Because $a_s \ge 1$, at least $m + 1$ traps satisfy $n - s - a_s \le m - 1 < m$, so adding one more jump (up to $m = k$) always strictly decreases total damage. Thus it is optimal to jump exactly $k$ traps minimizing $c_i = (n - i) - a_i$.

## 2. Algorithm Walkthrough
1. Compute `sum = sum(a_i)` and $c_i = n - 1 - i - a_i$ (0-indexed) in an `Int32Array`.
2. Numerically sort `c` via `Int32Array.prototype.sort()`.
3. Add the $k$ smallest values of `c` to `sum` and subtract $k(k - 1) / 2$.

## 3. Complexity
- **Time Complexity:** $O(n \log n)$ per test case, $O(\sum n \log n)$ total.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See [traps.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/traps.js).
