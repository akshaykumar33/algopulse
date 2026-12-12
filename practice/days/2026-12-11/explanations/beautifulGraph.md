# [1093D — Beautiful Graph](https://codeforces.com/problemset/problem/1093/D)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** dfs and similar, graphs

## 1. Intuition & Core Invariant
For every edge $(u, v)$, $a_u + a_v$ must be odd, meaning $a_u$ and $a_v$ have opposite parities. Thus every connected component must be bipartite. Within a bipartite component of partition sizes $(c_0, c_1)$, there are two parity assignments:
- Parity 0 gets $\{1, 3\}$ ($2^{c_0}$ choices) and parity 1 gets $\{2\}$ ($1^{c_1}$ choice), or vice versa ($2^{c_1}$ ways).
Total ways for the component is $(2^{c_0} + 2^{c_1}) \bmod 998244353$.

## 2. Algorithm Walkthrough
1. Precompute powers of 2 modulo `998244353` up to $3 \cdot 10^5$.
2. Use a flat CSR adjacency list and iterative BFS to 2-color each connected component.
3. If any edge connects two same-colored vertices, output `0`; otherwise multiply the answer by $(2^{c_0} + 2^{c_1}) \bmod 998244353$.

## 3. Complexity
- **Time Complexity:** $O(\sum n + \sum m)$.
- **Space Complexity:** $O(\max n + \max m)$ with reusable typed arrays.

## 4. Reference Solution
See `solutions/beautifulGraph.js`.
