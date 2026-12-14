# MST Problem (CodeChef CC-MST101)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MST101](https://www.codechef.com/problems/MST101)
- **Difficulty / Rating:** 2350
- **Solution File:** `mSTProblem.js`

## 2. Core Intuition
In Kruskal's algorithm on $K_N$ with distinct edge weights $\{1, \dots, M\}$, the $k$-th tree edge $e_k$ ($1 \le k \le N-1$) can be delayed at most until all $\binom{k}{2}$ pairs among the $k$ vertices already merged are exhausted, so $e_k \le \binom{k}{2} + 1$. Thus valid MST weights $K$ are precisely integers in $[K_{\min}, K_{\max}]$ where $K_{\min} = \frac{N(N-1)}{2}$ and $K_{\max} = \frac{N(N-1)(N-2)}{6} + (N-1)$. Greedily raising $e_{N-1}, \dots, e_1$ up to their caps achieves $K$, and assigning unused weights ascending to non-tree pairs $(u, v)$ ($1 \le u < v < N$) ordered by $v$ ensures each non-tree weight forms a cycle before the next tree edge.

## 3. Complexity
- **Time:** $O(N^2)$ per test case.
- **Space:** $O(N^2)$.
