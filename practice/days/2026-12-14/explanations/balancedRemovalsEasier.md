# Balanced Removals (Easier) (Codeforces 1237C1)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1237C1](https://codeforces.com/problemset/problem/1237/C1)
- **Difficulty / Rating:** 1700
- **Tags:** constructive algorithms, geometry, greedy
- **Solution File:** `balancedRemovalsEasier.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Sort all points lexicographically by $(x, y, z)$.
- First pair adjacent points sharing the same $(x, y)$, leaving at most one point per $(x, y)$ line; no remaining point has both matching $x$ and $y$, so their bounding box is empty.
- Next pair adjacent remaining points sharing the same $x$ (now ordered strictly by $y$), leaving at most one point per $x$-plane. Finally pair adjacent remaining points (now strictly ordered by $x$).

## 3. Complexity
- **Time Complexity:** $O(n \log n)$
- **Space Complexity:** $O(n)$
