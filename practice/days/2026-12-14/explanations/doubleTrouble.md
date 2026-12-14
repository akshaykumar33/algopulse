# Double Trouble (CC-TFALL)

- **Link:** [TFALL](https://www.codechef.com/problems/TFALL)
- **Core Insight:** Move 1 always activates a single contiguous interval $[a, b]$. If $a > 1$ and $b < N$, Move 2 cannot cross $[a, b]$ because hitting an already-activated ball stops the chain. Thus Move 1 must cover a prefix $[1, a]$ (best is $\max(R_1, P_{\text{left}})$) or a suffix $[b, N]$ (best is $\min(S_{\text{right}}, L_N)$).
- **Algorithm:** Compute `R1` (right-chain from `1`), `pLeft` (furthest index reaching `1` leftward), `sRight` (earliest index reaching `N` rightward), and `lN` (left-chain from `N`). Answer is `YES` iff $\max(R_1, p_{\text{left}}) + 1 \ge \min(s_{\text{right}}, L_N)$.
- **Complexity:** $O(N)$ time, $O(N)$ space.
