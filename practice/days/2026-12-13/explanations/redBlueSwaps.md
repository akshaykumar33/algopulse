# Red Blue Swaps (CodeChef CC-REDBLUESW)

- **ID:** CC-REDBLUESW | **Rating:** 1917 | **File:** `solutions/redBlueSwaps.js`

## Core Insight
Swaps only occur between adjacent red and blue elements where `red > blue`, which is symmetric and preserves the relative order of all red elements $R$ and all blue elements $B$. Any interleaving of $R$ and $B$ preserving the initial relative order of every pair $(R_i, B_j)$ with $R_i < B_j$ is reachable. Each $R_i$ thus has a valid range $[lo_i, hi_i]$ of how many blue elements precede it, counted via prefix-sum DP modulo `998244353`.

## Complexity
- **Time:** $O(N^2)$ per test case, $O(\sum N^2)$ total.
- **Space:** $O(N)$ auxiliary.

## Edge Cases
- All elements same color ($rCnt = 0$ or $bCnt = 0$) returns `1`.
