# Mystic Slimes (CodeChef CC-MYSSLIME)

- **Platform:** CodeChef ([CC-MYSSLIME](https://www.codechef.com/problems/MYSSLIME)) | **Rating:** 1879 | **File:** `mysticSlimes.js`

## Core Intuition
- Any contiguous block of length $\ge 2$ can collapse to a single slime of power `0`: let the smaller of two adjacent slimes eat the larger to become `0`, then let `0` eat every remaining slime in the block.
- Suppose original slime $k$ survives to the end:
  - If $N = 2$: answer is $|A_0 - A_1|$.
  - If $N = 3$: endpoints give $A_0$ or $A_2$ (the other pair collapses to `0`); the middle gives $\max(0, A_1 - A_0 - A_2)$.
  - If $N \ge 4$: any $k \in [2, N-3]$ has both left and right blocks of length $\ge 2$, both collapsing to `0`, yielding $A_k$. Endpoints $0, N-1$ yield $A_0, A_{N-1}$, while $k=1$ gives $A_1 - A_0$ and $k=N-2$ gives $A_{N-2} - A_{N-1}$.

## Complexity
- **Time:** $O(N)$ per test case ($N \le 50$).
- **Space:** $O(N)$.

## Edge Cases
- $N = 2$ and $N = 3$ handled explicitly because side blocks cannot independently collapse to `0`.
