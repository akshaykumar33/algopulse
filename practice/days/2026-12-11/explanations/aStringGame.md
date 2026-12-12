# A String Game (CodeChef CC-ASTRGAME)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-ASTRGAME](https://www.codechef.com/problems/ASTRGAME)
- **Rating:** 1839
- **Solution File:** `aStringGame.js`

## 2. Core Intuition & Algorithm
Erasing a dictionary substring $S[a \dots b-1]$ inside an active substring $S[l \dots r-1]$ splits the remaining game into two independent subgames: $S[l \dots a-1]$ and $S[b \dots r-1]$.

By the Sprague-Grundy theorem, the Grundy number of the resulting state is `dp[l][a] ^ dp[b][r]`.
1. Precompute for each start index $a$ all end indices $b$ such that $S[a \dots b-1]$ is in the dictionary.
2. Compute `dp[l][r]` in increasing order of interval length $r - l$ as the MEX of `dp[l][a] ^ dp[b][r]` over all matching `[a, b)` inside `[l, r)`.
3. Teddy (the first player) wins iff `dp[0][|S|] != 0`.

## 3. Complexity
- **Time Complexity:** $O(|S|^3 \cdot \text{matches})$ per test case.
- **Space Complexity:** $O(|S|^2)$ for the DP table.
