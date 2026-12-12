# [CC-SORTSUB7EZ — Sortable Subarrays (Easy)](https://www.codechef.com/problems/SORTSUB7EZ)

**Platform:** CodeChef | **Rating:** 1830 | **Contest:** START189

## 1. Intuition & Core Invariant
Using $A_i \leftarrow A_i \bmod X$ ($X \ge 1$), any integer $v$ can either remain unchanged ($v$) or decrease to any integer in $[0, \lfloor (v - 1)/2 \rfloor]$ (achieved directly with $X = v - t$). No integer strictly between $\lfloor (v - 1)/2 \rfloor$ and $v$ is reachable.

## 2. Algorithm Walkthrough
For each starting index $l$, greedily extend $r$ by maintaining the minimum feasible value `prev` of the $r$-th element strictly greater than the previous element ($prev = -1$ initially): pick `prev + 1` if `prev + 1 <= floor((a[r] - 1) / 2)`, else `a[r]` if `a[r] > prev`, otherwise stop extending from $l$.

## 3. Complexity
- **Time Complexity:** $O(N^2)$ per testcase ($O(\sum N^2)$ total).
- **Space Complexity:** $O(N)$.

## 4. Reference Solution
See `solutions/sortableSubarraysEasy.js`.
