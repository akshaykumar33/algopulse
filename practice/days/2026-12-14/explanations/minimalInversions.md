# Minimal Inversions (CC-MININV)

- **Link:** [MININV](https://www.codechef.com/problems/MININV)
- **Core Insight:** Incrementing $[L, R]$ by 1 gives net inversion reduction $\Delta(L, R) = \#\{i < L \le j \le R : A_i = A_j + 1\} - \#\{L \le i \le R < j : A_i = A_j\}$. Setting $R = N$ eliminates the negative suffix penalty completely and maximizes the positive term, so $\Delta(L, N) \ge \Delta(L, R)$ always.
- **Algorithm:** Sweep $L$ from $1$ to $N$ maintaining frequency counts `leftCnt` on $[1, L-1]$ and `rightCnt` on $[L, N]$ and updating the active $(v+1, v)$ cross-count in $O(1)$ per step.
- **Complexity:** $O(N)$ time, $O(N)$ space.
