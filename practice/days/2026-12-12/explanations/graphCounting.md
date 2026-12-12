# [CC-GRAPHCT — Graph Counting](https://www.codechef.com/problems/GRAPHCT)

**Platform:** CodeChef | **Rating / Difficulty:** 1916 | **Tags:** codechef

## 1. Intuition & Core Invariant
A graph avoids a $C_5$ minor if and only if its longest simple cycle has length at most $4$. For $n \ge 5$, ear decomposition shows that any simple biconnected graph with circumference $\le 4$ must consist of two hub vertices $\{u, v\}$ and $n - 2$ degree-$2$ vertices each adjacent to both $u$ and $v$ ($K_{2, n-2}$), optionally with edge $(u, v)$ ($K_{2, n-2} + e$).

## 2. Algorithm Walkthrough
1. Handle $n \le 4$ directly: $(1,0) \to 1$, $(2,1) \to 1$, $(3,3) \to 1$, $(4,4) \to 3$, $(4,5) \to 6$, $(4,6) \to 1$.
2. For $n \ge 5$, output $\binom{n}{2} = n(n-1)/2$ when $m = 2n - 4$ or $m = 2n - 3$, and $0$ otherwise.

## 3. Complexity
- **Time Complexity:** $O(1)$ per test case.
- **Space Complexity:** $O(1)$.

## 4. Reference Solution
See [graphCounting.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/graphCounting.js).
