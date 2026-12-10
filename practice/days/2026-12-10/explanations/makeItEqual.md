# Make It Equal (Codeforces 1065C)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1065C](https://codeforces.com/problemset/problem/1065/C)
- **Difficulty / Rating:** 1600
- **Tags:** greedy
- **Solution File:** `makeItEqual.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Target Height:** All towers must end at the same height, and stopping at $minH = \min(h_i)$ is always optimal since slicing further down cannot save any slices.
2. **Layer Decomposition:** For each unit height $H \in [minH + 1, maxH]$, let `cnt[H]` be the number of towers with $h_i \ge H$ (computed via suffix sums of the height frequency array). Dropping the cut height from $H$ to $H - 1$ removes `cnt[H]` cubes.
3. **Greedy Partitioning:** Since $k \ge n \ge \text{cnt}[H]$, every single unit layer fits inside one good slice. Greedily packing as many consecutive top-down layers as possible into the current slice without exceeding cost $k$ minimizes the total number of slices by a standard exchange argument.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n + \max h_i)$ | Counting heights plus a single top-down sweep over $[minH + 1, maxH]$ ($\max h_i \le 2 \cdot 10^5$). |
| **Space Complexity** | $O(\max h_i)$ | One `Int32Array` of size $200005$. |

---

## 4. Edge Cases & Boundary Conditions
- **Already equal ($minH = maxH$ or $n = 1$):** Loop does not execute and `cur = 0`, returning `0`.
- **Large $k$ ($k = 10^9$):** Entire $[minH + 1, maxH]$ range fits in a single slice (`ans = 1`) whenever `minH < maxH` and total cubes removed $\le k$.
