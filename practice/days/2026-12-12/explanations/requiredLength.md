# [1681D — Required Length](https://codeforces.com/problemset/problem/1681/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** brute force, dfs and similar, dp, hashing, shortest paths

## 1. Intuition & Core Invariant
Every valid operation multiplies $x$ by a non-zero digit $y \in \{2, \dots, 9\}$ present in its decimal representation (multiplying by $0$ or $1$ never helps).
Because $x$ initially has $< n$ digits and $y \le 9$, a single step from a value $< 10^{n-1}$ produces $< 10^n$, so it never overshoots $n$ digits. Moreover, every reachable state $< 10^{n-1}$ has the form $x_0 \cdot 2^a 3^b 5^c 7^d < 10^{18}$, bounding the state space tightly enough for BFS with `BigInt`.

## 2. Algorithm Walkthrough
1. Compute `target = 10n ** BigInt(n - 1)`. If `x >= target`, print `0`.
2. Run BFS using a `Set` of visited `BigInt` values and index-pointer arrays `qx`, `qd`.
3. For each popped state `cur`, compute its bitmask of decimal digits and transition via `dig = 9..2` (`cur * BigInt(dig)`), returning `d + 1` as soon as `nxt >= target`.

## 3. Complexity
- **Time Complexity:** $O(S \cdot \log_{10} 10^n)$ where $S$ is the number of reachable $7$-smooth multiples $< 10^{n-1}$.
- **Space Complexity:** $O(S)$.

## 4. Reference Solution
See [requiredLength.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/requiredLength.js).
