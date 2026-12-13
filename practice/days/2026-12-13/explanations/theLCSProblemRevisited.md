# The LCS Problem Revisited (CodeChef CC-J2)

- **ID:** CC-J2 | **Rating:** 1872 | **File:** `solutions/theLCSProblemRevisited.js`

## Core Insight
Using standard LCS DP with rolling rows: when $S_{i-1} = T_{j-1}$, every LCS of $(i-1, j)$ or $(i, j-1)$ of length $dp[i][j]$ must end with this matched character, so `cnt[i][j] = cnt[i-1][j-1]`. When $S_{i-1} \ne T_{j-1}$ and $dp[i-1][j] = dp[i][j-1] = L$, inclusion-exclusion gives `cnt[i-1][j] + cnt[i][j-1] - (dp[i-1][j-1] == L ? cnt[i-1][j-1] : 0)` modulo `23102009`.

## Complexity
- **Time:** $O(|S| \cdot |T|)$ per test case.
- **Space:** $O(|T|)$ using rolling `Int32Array` rows.

## Edge Cases
- Disjoint strings yield `0 1` (empty subsequence). Modulo is `23102009`.
