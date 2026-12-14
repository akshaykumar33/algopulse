# Ones and Twos (Codeforces 1896D)

- **ID:** 1896D | **Rating:** 1700 | **File:** `solutions/onesAndTwos.js`

## Core Insight
Let $S = \sum a_i$. Shrinking a subarray by removing an endpoint `2` or two endpoint `1`s reduces the sum by $2$, so every $s \le S$ with $s \equiv S \pmod 2$ is achievable. Any subarray sum of opposite parity must omit an odd number of `1`s, so its maximum value is $\max(S - (2f_1 + 1), S - (2(n - 1 - l_1) + 1))$ where $f_1, l_1$ are the first and last indices of `1`. An iterative segment tree maintains $f_1$ and $l_1$ in $O(\log n)$ per update.

## Complexity
- **Time:** $O((n + q) \log n)$ per test case
- **Space:** $O(n)$
