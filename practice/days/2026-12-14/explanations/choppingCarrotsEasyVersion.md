# Chopping Carrots (Easy Version) (Codeforces 1706D1)

- **ID:** 1706D1 | **Rating:** 1700 | **File:** `solutions/choppingCarrotsEasyVersion.js`

## Core Insight
Fixing the minimum quotient $m = \min_i \lfloor a_i / p_i \rfloor \in [0, a_1]$, each distinct value $a_i$ achieves its smallest possible $\lfloor a_i / p_i \rfloor \ge m$ by taking the largest valid divisor $p_i = k$ (for $m = 0$) or $p_i = \min(k, \lfloor a_i / m \rfloor)$ (for $m \ge 1$). Iterating $m \le a_1 \le 3000$ over deduplicated $a$ takes minimal memory and finds the global minimum range.

## Complexity
- **Time:** $O(n \cdot a_1)$ per test case
- **Space:** $O(n)$
