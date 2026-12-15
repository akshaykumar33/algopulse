# Red and Blue Elements (CodeChef CC-REDBLUE7)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-REDBLUE7](https://www.codechef.com/problems/REDBLUE7)
- **Difficulty / Rating:** 1290
- **Tags:** codechef
- **Solution File:** `redAndBlueElements.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition
With $S = \sum A_i$ and $k = C_R$, $S_R C_B + S_B C_R = S_R(N - 2k) + S \cdot k$. For $1 \le k \le \lfloor N/2 \rfloor$, $N - 2k \ge 0$, so maximizing $S_R$ means coloring the $k$ largest elements red. Use `BigInt` since the product can reach $2 \cdot 10^{17}$.

## 3. Complexity
- **Time:** $O(N \log N)$ per test case.
- **Space:** $O(N)$.
