# Triangles (Codeforces 1453C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1453C](https://codeforces.com/problemset/problem/1453/C)
- **Difficulty / Rating:** 1700
- **Tags:** greedy, implementation
- **Solution File:** `triangles.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- A triangle with one axis-parallel side has doubled area $|c_1 - c_2| \cdot |r_3 - r_1|$ (horizontal base) or $|r_1 - r_2| \cdot |c_3 - c_1|$ (vertical base).
- For each digit $d$, either both base endpoints already have digit $d$ in row $r$ (change the $3$rd vertex to row $0$ or $n-1$), or one base endpoint is at $(r, c)$ and the other is placed at $(r, 0)$ or $(r, n-1)$ while the $3$rd vertex uses the global $\text{minRow}[d]$ or $\text{maxRow}[d]$ (and symmetrically for columns).
- Tracking per-row and per-column min/max coordinates of each digit lets us evaluate all candidates in $O(10n)$ after one $O(n^2)$ scan.

## 3. Complexity
- **Time Complexity:** $O(n^2)$ per testcase
- **Space Complexity:** $O(n)$
