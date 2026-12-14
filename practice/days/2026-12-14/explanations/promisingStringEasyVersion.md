# Promising String (easy version) (Codeforces 1660F1)

- **ID:** 1660F1 | **Rating:** 1700 | **File:** `solutions/promisingStringEasyVersion.js`

## Core Insight
Each operation replaces `--` with `+`, decreasing $D = (\text{count of }- ) - (\text{count of }+)$ by $3$. Thus $D \ge 0$ and $D \equiv 0 \pmod 3$ are necessary. They are also sufficient: if $D = 3k > 0$, since at most $P + 1$ runs of `-` exist, the number of disjoint `--` pairs is at least $\frac{M - (P+1)}{2} = \frac{D - 1}{2} \ge \frac{D}{3} = k$ for $D \ge 3$. With $\sum n \le 3000$, we check all substrings in $O(n^2)$.

## Complexity
- **Time:** $O(n^2)$ per test case
- **Space:** $O(1)$ auxiliary
