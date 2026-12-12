# Mex Tree (Min) (CodeChef CC-MEXTREEMN)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MEXTREEMN](https://www.codechef.com/problems/MEXTREEMN)
- **Rating:** 1862
- **Solution File:** `mexTreeMin.js`

## 2. Core Intuition & Algorithm
Using the identity $\text{MEX}(S) = \sum_{k=1}^{N} [\{0, 1, \dots, k-1\} \subseteq S]$, the score equals the sum over $k = 1 \dots N$ of the number of simple paths containing all labels $0, 1, \dots, k-1$.

For any $N \ge 3$:
- At least $N$ paths contain `0` (all paths starting at the node labeled `0`), and at least $1$ path contains both `0` and `1` (the path between their vertices). Hence $\text{score} \ge N + 1$ always.
- **Non-path trees ($\exists$ vertex with degree $\ge 3$):** The tree has at least $3$ leaves. Placing `0`, `1`, `2` on three distinct leaves gives exactly $N$ paths containing `0`, $1$ path containing `{0, 1}`, and $0$ paths containing `{0, 1, 2}` (no simple path can visit three leaves). Thus the lower bound $N + 1$ is achieved.
- **Path graphs (all degrees $\le 2$):** Placing `0` at one endpoint yields $N$ paths containing `0`, and the full path between the two endpoints contains all $N$ labels, forcing $\text{score} \ge (N - 1) \cdot 1 + N = 2N - 1$. Placing `0` and `1` at opposite endpoints achieves $2N - 1$.

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case.
- **Space Complexity:** $O(N)$ for the degree array.
