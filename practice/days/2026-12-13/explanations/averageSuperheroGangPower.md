# Average Superhero Gang Power (Codeforces 1111B)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1111B](https://codeforces.com/problemset/problem/1111/B)
- **Difficulty / Rating:** 1700
- **Tags:** brute force, implementation, math
- **Solution File:** `averageSuperheroGangPower.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- If we delete $d$ superheroes ($0 \le d \le \min(n - 1, m)$), it is always optimal to delete the $d$ weakest ones.
- With the remaining $r = n - d$ strongest superheroes (sum $S_d$), we have $m - d$ operations left and can add at most $r \cdot k$ in total, so we add $\min(m - d, r \cdot k)$.
- Sort `a` ascending and check every valid $d$ in $O(n)$, taking the maximum average.

## 3. Complexity
- **Time Complexity:** $O(n \log n)$.
- **Space Complexity:** $O(n)$.
