# Five Dimensional Points (Codeforces 850A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [850A](https://codeforces.com/problemset/problem/850/A)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, geometry, math
- **Solution File:** `fiveDimensionalPoints.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- A point $a$ is good if and only if all pairwise angles among vectors $b - a$ ($b \neq a$) are at least $90^\circ$, i.e., $(b - a) \cdot (c - a) \le 0$.
- In $\mathbb{R}^d$, at most $2d$ nonzero vectors can have pairwise non-positive dot products (for $d = 5$, at most $10$ other points). Thus if $n \ge 12$, every point is bad and the answer is immediately $0$.
- When $n \le 11$, brute-force checking all triples $(a, b, c)$ takes at most $11^3$ operations.

## 3. Complexity
- **Time Complexity:** $O(n)$ input read and $O(1)$ check
- **Space Complexity:** $O(1)$ for $n > 11$, $O(n)$ otherwise
