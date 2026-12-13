# Alice Potter And Dumbledore Army (CodeChef CC-DUMBLEDORE)

## Core Intuition
- Since $T_1 \le T_2 \le \dots \le T_M$, each participant's tasks arrive in non-decreasing order.
- Minimizing the max-load for $k$ tasks takes a prefix of each participant's shortest tasks, so $ans_{i, k}$ is the $k$-th smallest prefix sum across all participants.
- Summing $ans_{i, k}$ over $k = 1 \dots i$ equals the sum of all prefix sums across all participants; adding $(P_i, T_i)$ increases the total by the updated `load[P_i]`.

## Complexity
- **Time:** $O(N + M)$
- **Space:** $O(N + M)$

## Edge Cases
- `load[p]` reaches $10^{12}$ (stored in `Float64Array`).
- Total sum reaches $5 \cdot 10^{17} > 2^{53} - 1$, accumulated exactly in base-$10^9$ `(hi, lo)` limbs.
