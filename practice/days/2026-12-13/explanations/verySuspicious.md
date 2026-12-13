# Very Suspicious (Codeforces 1670D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1670D](https://codeforces.com/problemset/problem/1670/D)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, brute force, geometry, greedy, implementation, math
- **Solution File:** `verySuspicious.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Lines can be drawn in 3 orientations parallel to the hexagon edges. Placing lines in general position ensures every pair of lines from distinct orientations creates 2 independent empty equilateral triangles.
- With $(a, b, c)$ lines in the 3 directions ($a + b + c = k$), the maximum number of triangles is $2(ab + bc + ca)$, maximized when $a, b, c$ differ by at most $1$.
- Since $f(k)$ is strictly increasing and $f(40{,}000) > 10^9$, binary search for the smallest $k$ with $f(k) \ge n$.

## 3. Complexity
- **Time Complexity:** $O(t \log \sqrt{n})$.
- **Space Complexity:** $O(1)$.
