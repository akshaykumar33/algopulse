# Yet Another Monster Fight (Codeforces 1901D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1901D](https://codeforces.com/problemset/problem/1901/D)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, dp, greedy, implementation, math
- **Solution File:** `yetAnotherMonsterFight.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Starting at monster $i$, the hit set always expands as a contiguous interval around $i$.
- For any $j < i$, the worst-case order hits all $n - 1 - j$ monsters to the right of $j$ before reaching $j$, dealing $x - (n - 1 - j)$ damage to $j$, so we need $x \ge a_j + n - 1 - j$.
- Symmetrically, for any $j > i$, all $j$ monsters to the left of $j$ can be hit first, requiring $x \ge a_j + j$; and for $j = i$, $x \ge a_i$.
- Precompute prefix maxima of $a_j + n - 1 - j$ and suffix maxima of $a_j + j$, and take the minimum over all starting positions $i$.

## 3. Complexity
- **Time Complexity:** $O(n)$.
- **Space Complexity:** $O(n)$.
