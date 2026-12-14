# Levko and Array Recovery (Codeforces 360A)

- **ID:** 360A | **Rating:** 1700 | **File:** `solutions/levkoAndArrayRecovery.js`

## Core Insight
Maintain the cumulative offset `shift[i]` and upper bound `ub[i]` (initially $10^9$) on each initial element $a_i$. Each range-max query `2 l r mx` implies $a_i \le mx - \text{shift}[i]$ for $i \in [l, r]$. Setting $a_i = \text{ub}[i]$ gives the pointwise largest valid initial array; replaying all $m$ operations verifies whether every range-max constraint is met with equality and within $[-10^9, 10^9]$.

## Complexity
- **Time:** $O(nm)$
- **Space:** $O(n + m)$
