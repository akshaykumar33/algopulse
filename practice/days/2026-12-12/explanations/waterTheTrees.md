# [1661C — Water the Trees](https://codeforces.com/problemset/problem/1661/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, greedy, math

## 1. Intuition & Core Invariant
Let $M = \max_i h_i$. Raising the target height by $2$ increases every deficit without changing parities, so the optimal target height is always either $M$ or $M + 1$ (checking $M + 1$ handles cases where flipping parities eliminates many forced odd-day `+1` steps).
For a fixed target $H$, let `ones` be the count of odd deficits $(H - h_i)$ and `sum` $= \sum (H - h_i)$. Then $D$ days suffice if and only if:
1. Odd days available $\lceil D / 2 \rceil \ge \text{ones}$, and
2. Total growth capacity $\lceil D / 2 \rceil + 2\lfloor D / 2 \rfloor = D + \lfloor D / 2 \rfloor \ge \text{sum}$.
(Since `sum - ones` is even, any leftover odd days pair up into `+2` steps.)

## 2. Algorithm Walkthrough
1. Find $M = \max_i h_i$.
2. Evaluate closed-form minimum days `calc(H)` for $H = M$ and $H = M + 1$:
   - `d1 = ones === 0 ? 0 : 2 * ones - 1`
   - `d2 = 2 * Math.floor(sum / 3) + (sum % 3)`
   - return `Math.max(d1, d2)`.
3. Print `Math.min(calc(M), calc(M + 1))`.

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case, $O(\sum n)$ total.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See [waterTheTrees.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/waterTheTrees.js).
