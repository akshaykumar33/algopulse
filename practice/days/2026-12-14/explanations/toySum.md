# Toy Sum (Codeforces 405D)

- **ID:** 405D | **Rating:** 1700 | **File:** `solutions/toySum.js`

## Core Insight
With $s = 10^6$, pairing $x$ with its mirror $s + 1 - x$ gives $s - (s + 1 - x) = x - 1$. For any $x \in X$ whose mirror is not in $X$, add $s + 1 - x$ to $Y$. Each matched pair $\{x, s + 1 - x\} \subseteq X$ contributes $(s - 1)$ on the LHS and is balanced by selecting one unused mirror pair $\{z, s + 1 - z\} \subseteq \{1, \dots, s\} \setminus X$. Since $n \le s/2$, enough unused pairs always exist.

## Complexity
- **Time:** $O(s)$
- **Space:** $O(s)$
