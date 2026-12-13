# Snakes and Graph (CodeChef CC-SNGRAPH)

- **ID:** CC-SNGRAPH | **Rating:** 1850 | **File:** `solutions/snakesAndGraph.js`

## Core Insight
An edge $(u, v)$ survives at threshold $d$ iff $\min(\deg(u), \deg(v)) > d$. Processing $d$ in reverse from $n - 1$ down to $0$, edges are only added into a DSU at bucket $d = \min(\deg(u), \deg(v)) - 1$. The minimum edges needed to connect the graph at each $d$ is `components - 1`.

## Complexity
- **Time:** $O((n + m)\alpha(n))$ per test case.
- **Space:** $O(n + m)$.

## Edge Cases
- $m = 0$ outputs $n - 1$ for all $d$; $n = 1$ outputs `0`.
