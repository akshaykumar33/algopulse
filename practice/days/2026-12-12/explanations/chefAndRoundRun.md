# [CC-CHEFRRUN — Chef and Round Run](https://www.codechef.com/problems/CHEFRRUN)

**Platform:** CodeChef | **Rating / Difficulty:** 1847 | **Tags:** codechef

## 1. Intuition & Core Invariant
Each box $i$ has a unique next box $(i + A_i + 1) \bmod N$, forming a functional graph (every vertex has out-degree $1$). A box is magic if and only if it can eventually return to itself, which holds precisely for vertices lying on a directed cycle.

## 2. Algorithm Walkthrough
1. Build `nxt[i] = (i + A_i + 1) % n` and track in-degrees `deg[nxt[i]]++`.
2. Peel all vertices with `deg[i] === 0` iteratively using Kahn's queue.
3. Every remaining vertex with `deg[i] > 0` lies on a directed cycle, so output `n - tail`.

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case, $O(\sum N)$ total.
- **Space Complexity:** $O(N)$ for `nxt`, `deg`, and queue `Int32Array`s.

## 4. Reference Solution
See [chefAndRoundRun.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/chefAndRoundRun.js).
