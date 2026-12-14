# Balance the Towers (CC-BTTOW)

- **Link:** [BTTOW](https://www.codechef.com/problems/BTTOW)
- **Core Insight:** After sorting $A$ ascending, an optimal assignment shifts a prefix $0 \dots i$ up by $+K$ and the suffix $i+1 \dots N-1$ down by $-K$ (or shifts all up by $+K$, giving $A_{N-1} - A_0$). Any split with $A_{i+1} < K$ is invalid since heights cannot become negative.
- **Algorithm:** Sort $A$, initialize `ans = A[N - 1] - A[0]`, and for each valid split `i` (`A[i + 1] >= K`) minimize `max(A[i] + K, A[N - 1] - K) - min(A[0] + K, A[i + 1] - K)`.
- **Complexity:** $O(N \log N)$ time, $O(N)$ space.
