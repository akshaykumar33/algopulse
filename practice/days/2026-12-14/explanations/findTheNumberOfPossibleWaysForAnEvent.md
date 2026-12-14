# Find the Number of Possible Ways for an Event (LeetCode LC-3317)

- **Platform / ID:** LeetCode [LC-3317](https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/) (`Hard`)
- **Solution File:** `findTheNumberOfPossibleWaysForAnEvent.js`

## Core Intuition
Let `dp[i][j]` be the number of ways to assign $i$ labeled performers to the $x$ labeled stages such that exactly $j$ distinct stages are non-empty:
$$\text{dp}[i][j] = j \cdot \text{dp}[i-1][j] + (x - j + 1) \cdot \text{dp}[i-1][j-1] \pmod{10^9+7}$$
Once $j$ bands exist, the jury can assign each band any score in $[1, y]$ in $y^j$ ways. Summing $\text{dp}[n][j] \cdot y^j$ over $1 \le j \le \min(n, x)$ gives the result.

## Complexity
- **Time:** $O(n \cdot \min(n, x))$.
- **Space:** $O(\min(n, x))$ via 1D rolling arrays.
