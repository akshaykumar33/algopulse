# Interval Cliques (CodeChef CC-INTCLIQUE)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-INTCLIQUE](https://www.codechef.com/problems/INTCLIQUE)
- **Difficulty / Rating:** 2343
- **Solution File:** `intervalCliques.js`

## 2. Core Intuition
Because all $2N$ endpoints are distinct, two intervals $I_X$ and $I_Y$ share an edge iff neither is contained in the other. Ordering intervals by left endpoint $L_j$ ascending, any pair $I_i, I_j$ with $L_i < L_j$ is non-nested iff $R_i < R_j$, which is transitive. Thus a clique corresponds precisely to an increasing subsequence of $R$ when sorted by $L$. Bucket-mapping `endAt[L] = R` over $[1, 2N]$ and computing the Longest Increasing Subsequence (LIS) of $R$ yields the maximum clique size.

## 3. Complexity
- **Time:** $O(N \log N)$ per test case.
- **Space:** $O(N)$.
