# Space Voyage (Codeforces 177E1)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [177E1](https://codeforces.com/problemset/problem/177/E1)
- **Difficulty / Rating:** 1700
- **Tags:** binary search
- **Solution File:** `spaceVoyage.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- On planet $i$, the Beaver spends $1 + \lfloor a_i x / b_i \rfloor$ days, so the total duration $f(x) = n + \sum \lfloor a_i x / b_i \rfloor$ is monotonically non-decreasing in $x \ge 1$.
- If all $a_i = 0$, $f(x) = n$ identically, giving $-1$ when $c = n$ and $0$ otherwise.
- Otherwise, binary search with `BigInt` (avoiding 64-bit overflow on $a_i \cdot x$) for the first $x_1$ with $f(x_1) \ge c$ and the first $x_2$ with $f(x_2) \ge c + 1$, bounded above by $\min_{a_i > 0} \lceil (c - n + 1) b_i / a_i \rceil$. The count is $x_2 - x_1$.

## 3. Complexity
- **Time Complexity:** $O(n \log(\text{hi}))$
- **Space Complexity:** $O(n)$
