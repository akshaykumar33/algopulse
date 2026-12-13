# Nephren gives a riddle (Codeforces 896A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [896A](https://codeforces.com/problemset/problem/896/A)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, dfs and similar
- **Solution File:** `nephrenGivesARiddle.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- Each string satisfies $f_i = A + f_{i-1} + B + f_{i-1} + C$, with $|f_i| = 2|f_{i-1}| + 68$.
- Since $k \le 10^{18}$ and $|f_{60}| > 10^{18}$, for any $n > 60$ the first $34(n - 60)$ characters of $f_n$ are repetitions of $A$, followed by $f_{60}$. We handle $n > 60$ in $O(1)$ using `BigInt` arithmetic without recursion.
- For $n \le 60$, precompute exact `BigInt` lengths `len[0..60]` and descend iteratively across the 5 segments $(A, f_{n-1}, B, f_{n-1}, C)$ in at most 60 steps.

## 3. Complexity
- **Time Complexity:** $O(q \cdot \min(n, 60))$.
- **Space Complexity:** $O(1)$.
