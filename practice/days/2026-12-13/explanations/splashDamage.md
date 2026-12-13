# Splash Damage (CodeChef CC-SPLDM)

- **ID:** CC-SPLDM | **Rating:** 1862 | **File:** `solutions/splashDamage.js`

## Core Insight
Shooting a subset $S$ in an acyclic order corresponds to orienting edges within each contiguous block of $S$ so every $i \in S$ has in-degree $< A_i$, while every $j \notin S$ has at least $A_j$ neighbors in $S$. Inside a block of $S$, the exact validity condition is that no two `1`s occur without a `3` between them. A 4-state linear DP (`sNo1`, `sHas1`, `skipOk`, `skipNeed`) computes the maximum $|S|$ in one pass.

## Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(1)$ auxiliary.

## Edge Cases
- $N = 1$ always returns `1`; adjacent `1`s cannot both be shot unless separated by a `3` or skipping one.
