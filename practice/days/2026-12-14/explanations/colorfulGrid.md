# Colorful Grid (Codeforces 1898C)

- **ID:** 1898C | **Rating:** 1700 | **File:** `solutions/colorfulGrid.js`

## Core Insight
The shortest path from $(1, 1)$ to $(n, m)$ has length $d = n + m - 2$, and every grid walk preserves parity $k \equiv d \pmod 2$. When $k \ge d$ and $k \equiv d \pmod 2$, we alternate colors along row $1$ and column $m$ (adding a $+2$ detour around $(1,1)\text{–}(2,2)$ at the start if $(k - d) \bmod 4 = 2$), and color the bottom-right $2 \times 2$ cycle to alternate continuously with the final edge into $(n, m)$, allowing arbitrarily many $+4$ loops.

## Complexity
- **Time:** $O(nm)$ per test case
- **Space:** $O(nm)$
