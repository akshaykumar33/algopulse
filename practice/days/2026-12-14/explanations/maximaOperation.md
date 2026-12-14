# Maxima Operation (CC-MAXIMAOP)

- **Link:** [MAXIMAOP](https://www.codechef.com/problems/MAXIMAOP)
- **Core Insight:** Sorting $A$ descending ($a_0 \ge a_1 \ge \dots \ge a_{N-1}$), surviving step $i$ requires $1 \le K_{\text{cur}} < a_i$ and applies the affine flip $K_{\text{cur}} \mapsto a_i - K_{\text{cur}}$. By induction, the set of initial $K$ surviving $i$ deletions is a single nested interval $[L_i, R_i]$.
- **Algorithm:** Track `[curL, curR]` and the affine transform `sign * K + c` across sorted $A$ descending (`|c| <= max(A)` always), then answer each query $K_j$ via binary search for the largest $i$ with $L_i \le K_j \le R_i$.
- **Complexity:** $O((N + Q) \log N)$ time, $O(N)$ space.
