# Minimum Time to Finish the Race (LeetCode LC-2188)

- **Platform / ID:** LeetCode [LC-2188](https://leetcode.com/problems/minimum-time-to-finish-the-race/) (`Hard`)
- **Solution File:** `minimumTimeToFinishTheRace.js`

## Core Intuition
Since $r_i \ge 2$ and $\text{changeTime} + f_i \le 2 \cdot 10^5$, a single tire is never used consecutively once its next lap time $f_i \cdot r_i^{x-1} \ge \text{changeTime} + f_i$, capping consecutive laps per tire at $\le 18$.

Precompute `best[x]`, the minimum time to run $x$ consecutive laps on one tire. Then run 1D DP with `dp[0] = -changeTime`:
$$\text{dp}[i] = \min_{1 \le j \le \min(i, \text{maxLen})} (\text{dp}[i - j] + \text{changeTime} + \text{best}[j])$$

## Complexity
- **Time:** $O(|\text{tires}| \log(\text{changeTime}) + \text{numLaps} \cdot \log(\text{changeTime}))$.
- **Space:** $O(\text{numLaps})$.
