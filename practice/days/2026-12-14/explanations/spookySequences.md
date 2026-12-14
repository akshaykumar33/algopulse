# Spooky Sequences (CodeChef CC-SPOOKYSEQ)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SPOOKYSEQ](https://www.codechef.com/problems/SPOOKYSEQ)
- **Difficulty / Rating:** 2304
- **Solution File:** `spookySequences.js`

## 2. Core Intuition
Friendship is an equivalence relation partitioning the $N$ people into connected components $C_1, \dots, C_c$ found via DSU. Inside each component $C_r$ of size $s_r$, members must appear in non-decreasing order of strength $A_v$, so equal-strength ties of multiplicity $f_{r, v}$ can be ordered in $\prod_v f_{r, v}!$ ways. Different components interleave freely in $N! / \prod_r s_r!$ ways, giving total count $N! \prod_r (\prod_v f_{r, v}! / s_r!) \bmod (10^9 + 7)$.

## 3. Complexity
- **Time:** $O(N \log N + M \alpha(N))$ per test case.
- **Space:** $O(N)$.
