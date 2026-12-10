# [1695C — Zero Path](https://codeforces.com/problemset/problem/1695/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** brute force, data structures, dp, graphs, greedy, shortest paths

## 1. Intuition & Core Invariant
Every path from $(1, 1)$ to $(n, m)$ visits $n + m - 1$ cells. If $n + m - 1$ is odd, the sum of $\pm 1$ values is always odd and can never equal $0$. When $n + m - 1$ is even, changing one `DR` corner to `RD` shifts the path sum by $0$ or $\pm 2$, so by continuity every even integer between the minimum achievable sum `mn` and maximum achievable sum `mx` is attainable!

## 2. Algorithm Walkthrough
1. If $(n + m - 1)$ is odd, skip the remaining $n \cdot m$ tokens and output `NO`.
2. Otherwise run rolling 1D grid DP (`mn[0..m-1]` and `mx[0..m-1]`) to compute the minimum and maximum path sums to $(n, m)$.
3. Output `YES` iff `mn[m - 1] <= 0 && mx[m - 1] >= 0`.

## 3. Complexity & Edge Cases
- **Time Complexity:** $O(n \cdot m)$ per test case, $O(\sum n \cdot m)$ overall.
- **Space Complexity:** $O(m)$.
- **Edge Cases:** Negative `-1` inputs (requires signed integer parser); must still consume all $n \cdot m$ input tokens when $n + m - 1$ is odd in multi-test inputs.

## 4. Reference Solution
See `solutions/zeroPath.js`.
