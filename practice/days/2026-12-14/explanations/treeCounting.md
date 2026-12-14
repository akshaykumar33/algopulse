# Tree Counting (CC-TREECNT7)

- **Link:** [TREECNT7](https://www.codechef.com/problems/TREECNT7)
- **Core Insight:** Distance-2 operations preserve the total $A$-sum on each side of the tree's unique bipartition $(L, R)$, and the distance-2 graph within each side is connected. Thus a labelled tree is good iff $\sum_{u \in L} (A_u - 1) = 0$ with $1 \le |L| \le N-1$.
- **Algorithm:** Fix node `1` in $L$ to break symmetry, run bounded subset-sum DP (`s in [-N, N]`) for `dp[k][s]` (size $k$, sum $s$), and multiply by $k^{N-k-1}(N-k)^{k-1}$ (spanning trees of $K_{k, N-k}$) modulo `998244353`.
- **Complexity:** $O(N^3)$ worst-case with suffix-sum pruning, $O(N^2)$ space.
