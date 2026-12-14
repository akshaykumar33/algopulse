# Three Logos (Codeforces 581D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [581D](https://codeforces.com/problemset/problem/581/D)
- **Difficulty / Rating:** 1700
- **Tags:** bitmasks, brute force, constructive algorithms, geometry, implementation, math
- **Solution File:** `threeLogos.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- The side length of the square must be $S = \sqrt{\sum x_i y_i}$ (an integer).
- Any tiling of a square by $3$ rectangles is a guillotine tiling: up to permuting the $3$ rectangles and rotating them (which also covers transposing the entire square), either all $3$ have width $S$ and heights summing to $S$, or one has size $S \times h_0$ and the other two both have height $S - h_0$ and widths summing to $S$.
- Try all $6$ permutations and $8$ orientation masks.

## 3. Complexity
- **Time Complexity:** $O(S^2)$
- **Space Complexity:** $O(S^2)$
