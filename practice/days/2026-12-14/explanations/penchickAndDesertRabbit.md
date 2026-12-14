# Penchick and Desert Rabbit (Codeforces 2031D)

- **ID:** 2031D | **Rating:** 1700 | **File:** `solutions/penchickAndDesertRabbit.js`

## Core Insight
No jump can cross between $[1, i]$ and $[i+1, n]$ if and only if $\text{prefMax}[i] \le \text{sufMin}[i+1]$. Otherwise, from any $x \le i$ one can jump backward to $\text{prefMax}[i]$ and then forward to $\text{sufMin}[i+1]$ in $[i+1, r]$, connecting the entire component up to the next cut. Sweeping right-to-left sets $\text{ans}[i] = \text{prefMax}[i]$ at cuts and $\text{ans}[i+1]$ otherwise.

## Complexity
- **Time:** $O(n)$ per test case
- **Space:** $O(n)$
