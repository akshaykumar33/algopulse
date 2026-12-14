# White Sheet (Codeforces 1216C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1216C](https://codeforces.com/problemset/problem/1216/C)
- **Difficulty / Rating:** 1700
- **Tags:** geometry, math
- **Solution File:** `whiteSheet.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Because all sheets are closed axis-aligned rectangles, a point in $W$ lies strictly outside $B_1$ and $B_2$ if and only if the uncovered region $W \setminus (B_1 \cup B_2)$ has strictly positive area.
- By inclusion-exclusion, this remaining area is $\text{Area}(W) - \text{Area}(W \cap B_1) - \text{Area}(W \cap B_2) + \text{Area}(W \cap B_1 \cap B_2)$, which fits in $53$-bit integers ($\le 10^{12}$).

## 3. Complexity
- **Time Complexity:** $O(1)$
- **Space Complexity:** $O(1)$
