# Chef and Strange Matrix (CodeChef CC-CHEFBM)

- **Platform:** CodeChef ([CC-CHEFBM](https://www.codechef.com/problems/CHEFBM)) | **Rating:** 1900 | **File:** `chefAndStrangeMatrix.js`

## Core Intuition
- In each row $i$, moving from column $m$ down to $1$ is valid iff $a_{i, j-1} \le a_{i, j}$ for every $2 \le j \le m$.
- If valid, the step costs telescope to $\sum_{j=2}^m (a_{i, j} - a_{i, j-1}) = a_{i, m} - a_{i, 1} = (m - 1) + \text{cnt}[m] - \text{cnt}[1]$.
- Group the $p$ increments by row via a flat `Int32Array` linked list, sort and run-length compress the updated columns in each row, and verify that every updated column $c < m$ satisfies $\text{cnt}[c] \le \text{cnt}[c+1] + 1$.

## Complexity
- **Time:** $O(n + p \log p)$ ($n, m, p \le 10^5$).
- **Space:** $O(n + p)$.

## Edge Cases
- Single test case input (no $T$).
- $m = 1$ returns `0` cleanly since $\text{cnt}[m] = \text{cnt}[1]$ and $m - 1 = 0$.
- Rows with $0$ increments output `m - 1`.
