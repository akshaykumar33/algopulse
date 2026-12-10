# Doom Bakes Cakes (CodeChef CC-CAKEDOOM)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CAKEDOOM](https://www.codechef.com/problems/CAKEDOOM)
- **Solution File:** `doomBakesCakes.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
We must replace `?` with digits in $\{0, \ldots, K-1\}$ on a circular string of length $N$ to obtain the lexicographically smallest coloring with no equal circularly adjacent characters.
1. **$N = 1$:** No adjacency constraint exists; replace `?` with `'0'`, or keep the fixed digit.
2. **$K = 1$ ($N \ge 2$):** Impossible (`NO`).
3. **Fixed Adjacency Check:** If any two circularly adjacent fixed digits are already equal, output `NO`.
4. **$K = 2$ ($N \ge 2$):** Only alternating patterns `0101...` and `1010...` can be valid (requiring $N$ even). Test `0101...` first, then `1010...`.
5. **$K \ge 3$:** Since each `?` has at most $2$ circular neighbors and $K \ge 3$ colors exist, greedy left-to-right replacement choosing the smallest digit differing from $(i-1) \bmod N$ and $(i+1) \bmod N$ is guaranteed to always succeed and produce the lexicographically smallest valid string.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(N \cdot K)$ per test case ($N \le 100, K \le 10$).
- **Space Complexity:** $O(N)$.

---

## 4. Edge Cases & Boundary Conditions
- $N = 1, K = 1, S = \text{"?"}$: outputs `'0'`.
- $K = 2$ with odd $N$: always `'NO'`.
- Wrap-around conflict between $S[0]$ and $S[N-1]$ when $N \ge 2$.

---

## 5. Reference Implementation
`solutions/doomBakesCakes.js`
