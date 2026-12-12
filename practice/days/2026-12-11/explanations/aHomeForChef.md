# A Home for Chef (CodeChef CC-CHEFHOME)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CHEFHOME](https://www.codechef.com/problems/CHEFHOME)
- **Rating:** 1815
- **Solution File:** `aHomeForChef.js`

## 2. Core Intuition & Algorithm
Because Manhattan distance separates cleanly across coordinates:
$$\sum_{i=1}^{N} (|R - X_i| + |S - Y_i|) = \sum_{i=1}^{N} |R - X_i| + \sum_{i=1}^{N} |S - Y_i|$$
minimizing total distance reduces to independently minimizing along $X$ and $Y$:

- **Odd $N$:** Both sorted arrays $X$ and $Y$ have a unique median at index $\lfloor N/2 \rfloor$, so there is exactly `1` optimal integer grid point.
- **Even $N$:** Any integer $R \in [X_{N/2 - 1}, X_{N/2}]$ minimizes $\sum |R - X_i|$ (and similarly for $S \in [Y_{N/2 - 1}, Y_{N/2}]$). Hence the number of optimal integer grid points is:
  $$(X_{N/2} - X_{N/2 - 1} + 1) \times (Y_{N/2} - Y_{N/2 - 1} + 1)$$

Since $|X_i|, |Y_i| \le 10^8$, each side length can reach $2 \cdot 10^8 + 1$ and their product can reach $\approx 4 \cdot 10^{16} > 2^{53} - 1$, so the final multiplication uses `BigInt`.

## 3. Complexity
- **Time Complexity:** $O(N \log N)$ per test case ($O(N)$ when $N$ is odd).
- **Space Complexity:** $O(N)$ for `Float64Array` coordinate storage.
