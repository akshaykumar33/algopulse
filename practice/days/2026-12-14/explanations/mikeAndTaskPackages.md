# Mike and Task Packages (CC-MIKE2)

- **Link:** [MIKE2](https://www.codechef.com/problems/MIKE2)
- **Core Insight:** Avoiding failure on package $i$ requires $\lceil A_i / 2 \rceil$ tasks, and upgrading a non-failed package to successful costs $\lfloor A_i / 2 \rfloor$ additional tasks. Both costs increase monotonically with $A_i$, so greedy selection on sorted $A$ is optimal for both objectives.
- **Algorithm:** Sort $A$ ascending. First allocate $\lceil A_i / 2 \rceil$ to as many smallest packages as possible (`nonFailed`), then spend remaining budget on $\lfloor A_i / 2 \rfloor$ upgrades in increasing order (`succ`). Output `N - nonFailed` and `succ`.
- **Complexity:** $O(N \log N)$ time, $O(N)$ space (`X <= 10^15` fits safely in JS `Number`).
