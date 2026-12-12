# [1783C — Yet Another Tournament](https://codeforces.com/problemset/problem/1783/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1600 | **Tags:** binary search, greedy, sortings

## 1. Intuition & Core Invariant
Opponent $i$ (0-indexed $0..n-1$) beats all $j < i$, giving $i$ wins plus $1$ if they beat you.
If you win $w$ matches in total:
- All opponents $j > w$ have $\ge w + 1 > w$ wins regardless.
- All opponents $j < w$ have $\le w$ wins regardless.
- Opponent $w$ has $w$ wins if you beat them (tying you, giving place $n - w$), or $w + 1$ wins if you lose to them (giving place $n + 1 - w$).
Greedily maximizing $w$ by taking the $w$ smallest $a_i$ puts you at worst in place $n + 1 - w$, and you can improve to $n - w$ iff you can afford $w$ wins while including opponent $w$ (swapping out the $w$-th smallest element if needed).

## 2. Algorithm Walkthrough
1. Sort a copy `b` of `a` ascending and greedily find the maximum $w$ with $\sum_{i=0}^{w-1} b[i] \le m$.
2. If $w = n$, print `1`; if $w = 0$, print `n + 1`.
3. Otherwise check if `a[w] <= b[w - 1]` or `sum - b[w - 1] + a[w] <= m`; if so print `n - w`, else `n + 1 - w`.

## 3. Complexity
- **Time Complexity:** $O(n \log n)$ per testcase; $O(\sum n \log n)$ total.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See `solutions/yetAnotherTournament.js`.
