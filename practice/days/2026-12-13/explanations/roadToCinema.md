# Road to Cinema (Codeforces 729C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [729C](https://codeforces.com/problemset/problem/729/C)
- **Difficulty / Rating:** 1700
- **Tags:** binary search, greedy, sortings
- **Solution File:** `roadToCinema.js`

## 2. Core Intuition & Algorithm
Between consecutive sorted gas stations (distance $d$), a tank of capacity $v \ge d$ achieves minimum travel time $\max(d, 3d - v)$. Total time is monotonic in $v$, so binary search the minimum required capacity $v_{min}$ and pick the cheapest car with $v_i \ge v_{min}$.

## 3. Complexity
- **Time:** $O(k \log k + (n+k) \log s)$
- **Space:** $O(n + k)$

## 4. Edge Cases & Numeric Safety
- $s > t$ is impossible; `mid` computed with `Math.floor((lo + hi) / 2)` because `lo + hi` can exceed $2^{31}-1$.
