# Lucky Count (CodeChef CC-LUCKY1)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-LUCKY1](https://www.codechef.com/problems/LUCKY1)
- **Rating:** 1892
- **Solution File:** `luckyCount.js`

## 2. Core Intuition & Algorithm
Define $d(x) = F_4(x) - F_7(x)$ and prefix sum $P(k) = \sum_{x=1}^k d(x)$ with $P(0) = 0$.

A range $[L, R]$ satisfies $\sum_{x=L}^R F_4(x) = \sum_{x=L}^R F_7(x)$ iff $P(R) - P(L - 1) = 0$, i.e., $P(R) = P(L - 1)$.

Since $T \le 10^5$ and $N \le 10^5$, we precompute `ans[1..100000]` once globally:
- Maintain `freq[P + OFFSET]` in an `Int32Array` as $R$ sweeps from $1$ to $100000$.
- Each $R$ adds `freq[P + OFFSET]` matching left endpoints $L - 1$ to `total`, increments `freq[P + OFFSET]`, and stores `ans[R] = total` in a `Float64Array` (values up to $5 \cdot 10^9$).
- Each query $N$ is answered in $O(1)$.

## 3. Complexity
- **Time Complexity:** $O(\text{MAXN} \log_{10} \text{MAXN})$ precomputation + $O(1)$ per test case.
- **Space Complexity:** $O(\text{MAXN})$ auxiliary.
