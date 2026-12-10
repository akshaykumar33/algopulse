# Self-Measured Segments (CodeChef CC-SELFMEAS)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SELFMEAS](https://www.codechef.com/problems/SELFMEAS)
- **Solution File:** `selfMeasuredSegments.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
Let $dp[r]$ be the number of valid partitions of prefix $A[1..r]$ with $dp[0] = 1$.
A segment $[l..r]$ is self-measured iff $\max(A[l..r]) = r - l + 1$.
1. **CDQ Divide and Conquer:** To compute $dp[1..N]$ without $O(N^2)$ transitions or deep recursion on a Cartesian tree, split $[lo, hi]$ at $mid = \lfloor(lo + hi)/2\rfloor$:
   - Recursively solve $[lo, mid]$ so $dp[lo..mid]$ are finalized.
   - Precompute suffix maxima $smax[l] = \max(A[l..mid])$ for $l \in [lo..mid]$ and prefix maxima $pmax[r] = \max(A[mid+1..r])$ for $r \in [mid+1..hi]$.
   - If $smax[l] \ge pmax[r]$, the segment maximum is $smax[l]$, uniquely fixing $r = l + smax[l] - 1$. Check $mid < r \le hi$ and $pmax[r] \le smax[l]$.
   - If $pmax[r] > smax[l]$, the segment maximum is $pmax[r]$, uniquely fixing $l = r + 1 - pmax[r]$. Check $lo \le l \le mid$ and $smax[l] < pmax[r]$.
   - Recursively solve $[mid+1, hi]$.
2. **No Double Counting:** Strict inequality on one side ($smax[l] < pmax[r]$) and non-strict on the other ($pmax[r] \le smax[l]$) ensures every pair $(l, r)$ is evaluated once.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N \log N)$ per test case, $O(\sum N \log N)$ total.
- **Space Complexity:** $O(N)$ for `dp`, `smax`, `pmax` (`Int32Array`), recursion depth $\le 18$.

---

## 4. Edge Cases & Boundary Conditions
- Single-element base case $lo = hi$: only valid if $A[lo] = 1$.
- All $1$s or all $N$s ($N = 2 \cdot 10^5$): depth stays $\le \lceil \log_2 N \rceil$.
- Modulo $998244353$: single additions stay below $2 \cdot 10^9 < 2^{31}$, safe in `Int32Array`.

---

## 5. Reference Implementation
`solutions/selfMeasuredSegments.js`
