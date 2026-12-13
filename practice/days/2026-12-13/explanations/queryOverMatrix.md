# Query over Matrix (CodeChef CC-QMAXTRIX)

## Core Intuition
- Every row $i$ contributes $r_i = R_i - L_i + 1$ ones to the matrix sum, so the total sum is $S = \sum_{i=1}^N r_i$.
- Column sums $c_j$ (number of rows covering column $j$) are computed in $O(N)$ using a difference array and prefix sum.
- Removing row $x$ and column $y$ leaves $S - r_x - c_y + [L_x \le y \le R_x]$, whose parity determines `O` (odd) or `E` (even).

## Complexity
- **Time:** $O(N + Q)$
- **Space:** $O(N)$

## Edge Cases
- $N = 1$: remaining matrix is empty (sum $0$, `E`).
- Full rows ($1..N$) and $N = 10^5$: $S$ reaches $10^{10}$, stored safely in JS `Number`.
