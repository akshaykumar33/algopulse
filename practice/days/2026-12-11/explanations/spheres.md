# Spheres (CodeChef CC-KSPHERES)

- **Platform:** CodeChef ([CC-KSPHERES](https://www.codechef.com/problems/KSPHERES)) | **Rating:** 1908 | **File:** `spheres.js`

## Core Intuition
- The number of distinct spheres of radius $r$ ($1 \le r \le C$) is $w[r] = (\text{cntU}[r] \cdot \text{cntL}[r]) \bmod (10^9 + 7)$.
- An $X$-sequence requires $X + 1$ nested spheres with strictly increasing radii $r_1 < r_2 < \dots < r_{X+1}$.
- Compute the elementary symmetric polynomials via 1D subset-DP: `dp[k]` = number of ways to pick $k$ spheres with distinct radii, updated backwards for each radius $r = 1 \dots C$ via `dp[k] += dp[k - 1] * w[r]`.
- Output `dp[2], dp[3], ..., dp[C + 1]` (noting `dp[C + 1] = 0`).

## Complexity
- **Time:** $O(N + M + C^2)$ ($N, M \le 10^5, C \le 1000$).
- **Space:** $O(C)$.

## Edge Cases
- Single test case input (no $T$).
- $\text{cntU}[r] \cdot \text{cntL}[r]$ can reach $10^{10}$ (safe in `Number`), and `dp[k-1] * w[r]` uses 30-bit split `mulMod` to avoid overflow mod $10^9 + 7$.
