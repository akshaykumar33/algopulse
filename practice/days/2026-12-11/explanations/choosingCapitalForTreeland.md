# Choosing Capital for Treeland (Codeforces 219D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [219D](https://codeforces.com/problemset/problem/219/D)
- **Difficulty / Rating:** 1700
- **Tags:** dfs and similar, dp, graphs, trees
- **Solution File:** `choosingCapitalForTreeland.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Weighted Undirected Representation:** Replace each directed road $u \to v$ with two undirected arcs: $u \to v$ of weight $0$ (no reversal needed when traveling from $u$ to $v$) and $v \to u$ of weight $1$ (1 reversal needed).
2. **Rerooting Transition:** Root the tree at node $1$ via an iterative BFS, summing the downward arc weights to obtain `dp[1]`. Moving the root along an edge from parent $u$ to child $v$ flips only the direction required on edge $(u, v)$:
   $$\text{dp}[v] = \text{dp}[u] + \begin{cases} +1 & \text{if edge was } u \to v\,(w=0) \\ -1 & \text{if edge was } v \to u\,(w=1) \end{cases}$$
3. **Collecting All Optima:** Take the minimum `dp[i]` across $1 \dots n$ and list all vertices achieving it in ascending order.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n)$ | Iterative BFS rooting plus one linear rerooting sweep and one scan for minima. |
| **Space Complexity** | $O(n)$ | Flat CSR typed arrays (`head`, `to`, `next`, `wt`) for $n \le 2\cdot 10^5$. |

---

## 4. Edge Cases & Boundary Conditions
- **Path graph of length $2\cdot 10^5$:** Iterative BFS prevents call-stack overflow.
- **$n = 2$:** Single edge, one endpoint has cost `0` and the other `1`.
