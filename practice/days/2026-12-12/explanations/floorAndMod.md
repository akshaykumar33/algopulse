# [1485C — Floor and Mod](https://codeforces.com/problemset/problem/1485/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, brute force, math, number theory

## 1. Intuition & Core Invariant
Let $k = \lfloor a / b \rfloor = a \bmod b$. By definition of remainder, $0 \le k < b$, and since $a \ge 1$, $k \ge 1$.
Writing $a = k b + k = k(b + 1)$, the bounds $1 \le a \le x$ and $1 \le b \le y$ become:
$$k + 1 \le b \le \min\!\left(y, \left\lfloor \frac{x}{k} \right\rfloor - 1\right).$$
For any valid $b$ to exist, $k + 1 \le \lfloor x / k \rfloor - 1 \iff k(k + 2) \le x$, which bounds $k \le \sqrt{x} \le 31622$.

## 2. Algorithm Walkthrough
1. Iterate $k$ from $1$ while $k(k + 2) \le x$.
2. Compute `hi = min(y, floor(x / k) - 1)`.
3. If `hi >= k + 1`, add `hi - k` to `ans`.

## 3. Complexity
- **Time Complexity:** $O(\sqrt{x})$ per testcase.
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See `solutions/floorAndMod.js`.
