# Pavel and barbecue (Codeforces 756A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [756A](https://codeforces.com/problemset/problem/756/A)
- **Difficulty / Rating:** 1700
- **Tags:** constructive algorithms, dfs and similar
- **Solution File:** `pavelAndBarbecue.js`
- **Starter Template:** `templates/codeforces.js`

## 2. Core Intuition & Logic
- A skewer visits every position in both orientations if and only if the permutation $p$ forms a single cycle of length $n$ and the total number of flips $\sum b_i$ across that cycle is odd.
- If $p$ decomposes into $c > 1$ cycles, shifting one outgoing edge per cycle merges all $c$ cycles into one using $c$ changes (minimum possible while keeping $p$ a permutation). If $c = 1$, $0$ changes to $p$ are needed.
- If $\sum b_i$ is even, flipping any single bit of $b$ makes the sum odd, adding $1$ operation.

## 3. Complexity
- **Time Complexity:** $O(n)$
- **Space Complexity:** $O(n)$
