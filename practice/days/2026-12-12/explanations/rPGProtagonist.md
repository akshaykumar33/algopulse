# [1400B — RPG Protagonist](https://codeforces.com/problemset/problem/1400/B)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** binary search, brute force, greedy, math

## 1. Intuition & Core Invariant
Each sword and each war axe counts equally as 1 item toward the total. Without loss of generality, swap so that $s \le w$ (swords are no heavier than axes).
If we fix $x$ (the number of swords you take), you should greedily fill your remaining capacity $p - x \cdot s$ with as many axes as possible, $y = \min(cnt_w, \lfloor(p - xs)/w\rfloor)$, because leaving an axe behind gives the follower at most 1 item while costing you 1 item.
Once $(x, y)$ are fixed, the follower maximizes items by greedily taking as many remaining lighter items (swords) as possible, then remaining axes.

## 2. Algorithm Walkthrough
1. Ensure $s \le w$ by swapping `(s, cnt_s)` and `(w, cnt_w)` if $s > w$.
2. Loop $x$ from $0$ to $\min(cnt_s, \lfloor p / s \rfloor)$:
   - $y = \min(cnt_w, \lfloor (p - x \cdot s) / w \rfloor)$
   - $x_f = \min(cnt_s - x, \lfloor f / s \rfloor)$
   - $y_f = \min(cnt_w - y, \lfloor (f - x_f \cdot s) / w \rfloor)$
   - Update `ans = max(ans, x + y + x_f + y_f)`.

## 3. Complexity
- **Time Complexity:** $O(\min(cnt_s, cnt_w))$ per testcase; $O(\sum (cnt_s + cnt_w))$ total.
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See `solutions/rPGProtagonist.js`.
