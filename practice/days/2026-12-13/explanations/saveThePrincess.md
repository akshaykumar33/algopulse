# Save The Princess (CodeChef CC-SHIRO)

## Core Intuition
- Let $S = \sum a_i \le 10^4$. Shiro wins iff Abra's flags sum to at least $\lceil S / 2 \rceil$.
- Run 0/1 knapsack probability DP where `dp[s]` is the probability of obtaining exactly $s$ Abra flags.
- Transition per level $i$ in reverse sum order: `dp[s + a[i]] += dp[s] * (p[i]/100)` and `dp[s] *= (1 - p[i]/100)`.

## Complexity
- **Time:** $O(N \cdot \sum a_i)$ per test case
- **Space:** $O(\sum a_i)$

## Edge Cases
- Deterministic levels ($p_i = 0$ or $p_i = 100$).
- Odd vs even total flag count $S$.
