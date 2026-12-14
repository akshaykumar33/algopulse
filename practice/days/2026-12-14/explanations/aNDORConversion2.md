# AND OR Conversion 2 (CC-ANDOR2)

- **Link:** [ANDOR2](https://www.codechef.com/problems/ANDOR2)
- **Core Insight:** Each operation replaces $(0,1)$ or $(1,0)$ with $(0,0)$ or $(1,1)$, shifting boundaries between adjacent monochromatic runs or eliminating runs. Thus a binary string $B$ of length $N$ is reachable from $A$ iff the compressed alternating run-string of $B$ is a subsequence of the compressed alternating run-string of $A$ (of length $k$).
- **Algorithm:** That holds iff $B$ has $r < k$ runs (both starting bits valid: $2\binom{N-1}{r-1}$ ways each) or $r = k$ runs with $B_1 = A_1$ ($\binom{N-1}{k-1}$ ways). Precompute factorials modulo `998244353` up to $2 \cdot 10^5$.
- **Complexity:** $O(N_{\max} + \sum N)$ time, $O(N_{\max})$ space.
