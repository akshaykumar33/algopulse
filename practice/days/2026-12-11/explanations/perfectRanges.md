# Perfect Ranges (CodeChef CC-PERRANGES)

- **Platform:** CodeChef ([CC-PERRANGES](https://www.codechef.com/problems/PERRANGES)) | **Rating:** 1888 | **File:** `perfectRanges.js`

## Core Intuition
- A subrange $[L, R]$ is perfect iff we can choose $C_i \in \{A_i, B_i\}$ for $L \le i \le R$ such that $C_L < C_{L+1} < \dots < C_R$.
- For each index $i$, track:
  - `dpA`: the smallest $L \le i$ such that $[L, i]$ is perfect with $C_i = A_i$.
  - `dpB`: the smallest $L \le i$ such that $[L, i]$ is perfect with $C_i = B_i$.
- Transitions from $i-1$ to $i$ initialize `nA = i, nB = i`, then take the minimum valid predecessor start index whenever $A_{i-1} < A_i$, $B_{i-1} < A_i$, etc.
- Since any suffix of a perfect range is perfect, all $L \in [\min(\text{dpA}, \text{dpB}), i]$ form valid pairs $(L, i)$, contributing `i - min(dpA, dpB) + 1` to the total.

## Complexity
- **Time:** $O(N)$ per test case ($\sum N \le 2 \cdot 10^5$).
- **Space:** $O(N)$ for arrays $A, B$.

## Edge Cases
- Maximum answer is $\frac{N(N+1)}{2} \approx 2 \cdot 10^{10}$, safely within JS `Number` ($2^{53}-1$).
