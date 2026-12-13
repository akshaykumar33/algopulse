# Cross Coloring (Codeforces 1644D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1644D](https://codeforces.com/problemset/problem/1644/D)
- **Difficulty / Rating:** 1700
- **Tags:** data structures, implementation, math
- **Solution File:** `crossColoring.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Process operations in reverse order from $q$ down to $1$.
- Operation $i$ on $(x_i, y_i)$ leaves at least one cell with its color in the final grid if and only if either row $x_i$ was not colored later (and fewer than $m$ distinct columns were colored later) or column $y_i$ was not colored later (and fewer than $n$ distinct rows were colored later).
- Every visible operation independently multiplies the number of distinct colorings by $k$. Once all $n$ rows or all $m$ columns have been covered, all earlier operations are completely overwritten and we break.
- Timestamp arrays (`stamp = tc + 1`) avoid $O(n + m)$ per-testcase array resets.

## 3. Complexity
- **Time Complexity:** $O(q)$ per test case.
- **Space Complexity:** $O(\max(n, m, q))$.
