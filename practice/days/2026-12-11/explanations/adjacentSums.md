# Adjacent Sums (CodeChef CC-ADJSUM)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-ADJSUM](https://www.codechef.com/problems/ADJSUM)
- **Rating:** 1920
- **Solution File:** `adjacentSums.js`

## 2. Core Intuition & Algorithm
Consider any maximal contiguous segment of positive values in a good target array $B$:
- A length-1 positive segment cannot satisfy $B_i = B_{i-1} + B_{i+1}$ since its neighbors are $0$ (or boundary).
- A segment of length $\ge 2$ starting after a $0$ (or at index $1$) must have $B_l = B_{l+1} = x > 0$, which forces $B_{l+2} = 0$ (since $B_{l+1} = B_l + B_{l+2} \implies x = x + B_{l+2}$).

Hence every non-zero segment has exact length $2$ of the form `(x, x)` and is separated from any other non-zero pair by at least one `0`. Optimal cost for changing $(A_i, A_{i+1}) \to (x, x)$ is $|A_i - A_{i+1}|$.

1D DP with `Float64Array` (safe up to $2 \cdot 10^{14} < 2^{53}$):
- `dp[0] = 0`, `dp[1] = A[0]`, `dp[2] = min(dp[1] + A[1], |A[0] - A[1]|)`
- For $i \ge 3$: `dp[i] = min(dp[i - 1] + A[i - 1], dp[i - 3] + A[i - 3] + |A[i - 2] - A[i - 1]|)`

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case.
- **Space Complexity:** $O(N)$ auxiliary.
