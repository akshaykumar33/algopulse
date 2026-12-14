# Maximum Sum Permutation (CC-MAXSUMPERM)

- **Link:** [MAXSUMPERM](https://www.codechef.com/problems/MAXSUMPERM)
- **Core Insight:** Each index $i$ contributes `cnt[i] * A[i]` where `cnt[i]` is the number of queries covering $i$. By the rearrangement inequality, pairing larger `cnt[i]` with larger $A$ values maximizes the total sum.
- **Algorithm:** Compute `cnt[i]` in $O(N + Q)$ via a difference array, sort $A$ ascending, counting-sort indices by `cnt[i]`, and assign `A[k]` to `order[k]`.
- **Complexity:** $O(N \log N + Q)$ time, $O(N + Q)$ space.
