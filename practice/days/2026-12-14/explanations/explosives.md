# Explosives (CC-EXPLOSIVES)

- **Link:** [EXPLOSIVES](https://www.codechef.com/problems/EXPLOSIVES)
- **Core Insight:** Multiple prefix-clear operations are dominated by the single largest prefix-clear power $P$, so an optimal set of $k$ explosives uses at most one prefix clear ($P = b_j$ or $0$) and uses the remaining explosives as count clears. Feasibility is monotonic and depends only on the top $k$ largest powers.
- **Algorithm:** Precompute suffix counts `suf[x]` of targets $> x-1$, sort $B$ descending, and find the smallest $k$ such that $\sum_{t=0}^{k-1} b_t \ge \min(N, \min_{0 \le j < k} (b_j + \text{suf}[b_j + 1]))$.
- **Complexity:** $O(N + M \log M)$ time, $O(N + M)$ space.
