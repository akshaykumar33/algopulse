# [CC-P5BAR — Interesting Binary (Easy Version)](https://www.codechef.com/problems/P5BAR)

**Platform:** CodeChef | **Rating / Difficulty:** 1886 | **Tags:** codechef

## 1. Intuition & Core Invariant
Since $A_i \in \{0, 1\}$ and we can only increment elements, any value $\ge 4$ in a final valid array can be replaced by a value in $\{1, 2, 3\}$ not matching its at most two neighbors without violating $B_i \ge A_i$, strictly reducing cost. Thus optimal final values always lie in $\{0, 1, 2, 3\}$.

## 2. Algorithm Walkthrough
1. Maintain 4 scalar DP states `dp0, dp1, dp2, dp3` representing the minimum operations for prefix $0..i$ ending with value $0, 1, 2, 3$.
2. Transition each $v \in \{0, 1, 2, 3\}$ with $v \ge A_i$ from the minimum of `dp[u]` for $u \ne v$, adding cost $v - A_i$.
3. Print `Math.min(dp0, dp1, dp2, dp3)`.

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case.
- **Space Complexity:** $O(1)$ auxiliary space.

## 4. Reference Solution
See [interestingBinaryEasyVersion.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/interestingBinaryEasyVersion.js).
