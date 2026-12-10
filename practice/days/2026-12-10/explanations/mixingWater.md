# [1359C — Mixing Water](https://codeforces.com/problemset/problem/1359/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, math

## 1. Intuition & Core Invariant
Every even number of cups $2k$ yields exact average $\frac{h + c}{2}$, so $2$ cups dominates all larger even counts. Every odd number of cups $2k + 1$ ($k \ge 0$) yields $f(k) = \frac{(k+1)h + kc}{2k+1}$, which strictly decreases toward $\frac{h + c}{2}$ as $k \to \infty$.

## 2. Algorithm Walkthrough
1. If $2t \le h + c$, every odd count has temperature $> \frac{h+c}{2} \ge t$, so $2$ cups is optimal (and achieves $0$ error when $2t = h + c$).
2. Otherwise ($2t > h + c$), solve $f(k) \ge t$ for the largest integer $k_0 = \lfloor \frac{h - t}{2t - h - c} \rfloor$.
3. Compare the exact distances to $t$ of $2k_0 + 1$ cups and $2k_0 + 3$ cups via cross-multiplication in `BigInt` (breaking ties in favor of $2k_0 + 1$).

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(1)$ per test case.
- **Space Complexity:** $O(1)$.
- **Edge Cases:** $t = h$ gives $k_0 = 0 \implies 1$ cup; $2t = h + c$ gives $2$ cups; cross-multiplied numerators reach $\sim 2 \cdot 10^{18}$, requiring `BigInt` for exact tie-breaking.

## 4. Reference Solution
See `solutions/mixingWater.js`.
