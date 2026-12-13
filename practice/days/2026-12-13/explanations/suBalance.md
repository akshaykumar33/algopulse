# SuBalance (CodeChef CC-BALASUB)

## Core Intuition
- Any adjacent equal pair $A_i = A_{i+1}$ forms a balanced subarray `[i, i+1]` ($2$ prefix maxes, $2$ suffix maxes).
- Any local peak $A_{i-1} < A_i > A_{i+1}$ forms a balanced subarray `[i-1, i+1]` ($2$ prefix maxes, $2$ suffix maxes).
- Otherwise, $A$ is strictly decreasing then strictly increasing (V-shaped). A subarray in a V-shape is balanced iff $A_L = A_R$ ($L < R$); if all elements are distinct, no balanced subarray exists (`-1`).

## Complexity
- **Time:** $O(N)$ per test case
- **Space:** $O(N)$

## Edge Cases
- Strictly monotonic arrays or distinct V-shapes $\to -1$.
- $N = 2$: balanced iff $A_1 = A_2$.
