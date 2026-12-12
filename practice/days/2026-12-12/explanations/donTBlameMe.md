# [1829H — Don't Blame Me](https://codeforces.com/problemset/problem/1829/H)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** bitmasks, combinatorics, dp

## 1. Intuition & Core Invariant
Since $0 \le a_i \le 63$, every element has at most 6 bits.
Instead of running an $O(64 n)$ DP, we count frequencies `cnt[m]` of each value $m \in [0, 63]$. A non-empty subsequence has bitwise AND that is a **superset** of $m$ (i.e., `(AND & m) == m`) if and only if every chosen element is a superset of $m$.
Let $\text{sup}[m]$ be the count of elements in $a$ that are supersets of $m$. Then there are $2^{\text{sup}[m]} - 1$ non-empty subsequences whose AND is a superset of $m$. Inverting this superset sum via SOS (Sum Over Subsets / inclusion-exclusion) yields the exact count of subsequences whose AND equals $m$.

## 2. Algorithm Walkthrough
1. Precompute powers of $2$ modulo $10^9 + 7$ up to $2 \cdot 10^5$ and popcounts for `0..63`.
2. Count frequency `f[v]` of each $a_i$.
3. Apply forward superset SOS DP over 6 bits so `f[m]` becomes $\text{sup}[m]$.
4. Replace `f[m]` with `(pow2[f[m]] - 1) mod MOD`.
5. Apply inverse superset SOS DP over 6 bits so `f[m]` becomes the exact count of subsequences with AND equal to $m$.
6. Sum `f[m]` over all `m` with `popcount(m) === k`.

## 3. Complexity
- **Time Complexity:** $O(n + 64 \cdot 6)$ per testcase; $O(\sum n + 384 t)$ total.
- **Space Complexity:** $O(N_{\max})$ for precomputed powers of $2$ and $O(64)$ working buffers.

## 4. Reference Solution
See `solutions/donTBlameMe.js`.
