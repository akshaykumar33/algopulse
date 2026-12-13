# The Tower is Going Home (Codeforces 1044A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1044A](https://codeforces.com/problemset/problem/1044/A)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, two pointers
- **Solution File:** `theTowerIsGoingHome.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Vertical spells are infinite lines separating columns, while horizontal spells only block vertical steps between adjacent rows without ever blocking horizontal movement.
- Therefore, removing $k$ leftmost vertical spells allows the rook to move freely in every row across columns $[1, X]$, where $X$ is the $(k+1)$-th sorted vertical spell (or $10^9$ if $k = n$).
- Within $[1, X]$, a horizontal spell blocks the rook from advancing upward if and only if it spans the entire interval $[1, X]$, i.e., $x_1 = 1$ and $x_2 \ge X$.
- Sort the vertical spells and the $x_2$ endpoints of horizontal spells with $x_1 = 1$, then sweep $k = 0..n$ with two pointers to minimize $k + |\{h : h \ge X\}|$.

## 3. Complexity
- **Time Complexity:** $O((n + m) \log(n + m))$.
- **Space Complexity:** $O(n + m)$.
