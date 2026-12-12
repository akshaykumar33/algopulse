# [1814B — Long Legs](https://codeforces.com/problemset/problem/1814/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** brute force, math

## 1. Intuition & Core Invariant
Suppose the robot finishes with leg length $M \ge 1$. Increasing leg length from $1$ to $M$ takes $M - 1$ moves and passes through every intermediate length $1 \le r < M$. Thus, for each coordinate $x \in \{a, b\}$, writing $x = q M + r$ ($0 \le r < M$), the robot can jump once at length $r$ (if $r > 0$) and $q$ times at length $M$, achieving the minimum $\lceil x / M \rceil$ jumps. Total moves for fixed $M$:
$$f(M) = (M - 1) + \left\lceil \frac{a}{M} \right\rceil + \left\lceil \frac{b}{M} \right\rceil$$
Since $f(45000) \le 44999 + 22223 \cdot 2 = 89445$ for all $a, b \le 10^9$, any optimal $M$ satisfies $M \le 89445$.

## 2. Algorithm Walkthrough
1. Iterate $m$ from `1` to `min(89445, max(a, b))`.
2. Compute `m - 1 + Math.ceil(a / m) + Math.ceil(b / m)` and take the minimum.

## 3. Complexity
- **Time Complexity:** $O(\min(89445, \max(a, b)))$ per test case.
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See `solutions/longLegs.js`.
