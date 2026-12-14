# Grid Shuffle (CodeChef CC-SHUFGRID)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SHUFGRID](https://www.codechef.com/problems/SHUFGRID)
- **Difficulty / Rating:** 2470
- **Solution File:** `gridShuffle.js`

## 2. Core Intuition
Track only the location of the unique initial element $x = r \cdot N + c$ across $K$ steps. By row/column symmetry, all cells collapse to 3 states: State $0$ at $(r, c)$; State $1$ in row $r$ or column $c$ (excluding $(r, c)$); and State $2$ elsewhere. Computing the exact $3 \times 3$ transition probabilities modulo $998244353$ (via $N^{-1}$ and $2^{-1}$) and iterating $K \le 1000$ steps gives the exact probability at $(r, c)$.

## 3. Complexity
- **Time:** $O(K + \log \text{MOD})$ per test case.
- **Space:** $O(1)$.
