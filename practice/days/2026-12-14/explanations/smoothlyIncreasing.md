# Smoothly Increasing (CC-SMOOTHINC)

- **Link:** [SMOOTHINC](https://www.codechef.com/problems/SMOOTHINC)
- **Core Insight:** If $B$ of length $M$ with $B_1 \ge 1$ is smoothly increasing, induction on the difference array shows $B_i \ge 2^{i-1}$. Since $A_i \le 10^9 < 2^{30}$, any valid smoothly increasing array has length $M \le 30$, so $N > 31$ always yields all `0`s.
- **Algorithm:** Output `'0'.repeat(N)` when $N > 31$ (or when $> 2$ non-increasing adjacent pairs exist). Otherwise ($N \le 31$), test each deletion directly by simulating the difference-array levels in $O(N^2)$ per deletion.
- **Complexity:** $O(N)$ for $N > 31$ and $O(N^3)$ for $N \le 31$; $O(N)$ space.
