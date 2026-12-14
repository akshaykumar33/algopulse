# S-T Mincut (CodeChef CC-STMINCUT)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-STMINCUT](https://www.codechef.com/problems/STMINCUT)
- **Difficulty / Rating:** 2383
- **Solution File:** `sTMincut.js`

## 2. Core Intuition
By the Gomory-Hu theorem, a symmetric non-negative matrix $C$ ($C_{ii} = 0$) is the all-pairs mincut matrix of an undirected graph iff $C_{ij} \ge \min(C_{ik}, C_{kj})$ for all $i, j, k$. The element-wise minimum valid matrix $C \ge A$ is given by the widest-path bottleneck weights of $B_{ij} = \max(A_{ij}, A_{ji})$, which equals the path-minimum edge weights in a Maximum Spanning Tree of $B$. Run dense $O(N^2)$ Prim's algorithm to obtain the $N-1$ MST edges, sort them descending, and aggregate $\sum_{i \neq j} C_{ij}$ using DSU before subtracting $\sum A_{ij}$.

## 3. Complexity
- **Time:** $O(N^2)$ per test case.
- **Space:** $O(N^2)$.
