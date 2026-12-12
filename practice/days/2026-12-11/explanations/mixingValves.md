# Mixing Valves (CodeChef CC-MIXVALVE)

- **Platform:** CodeChef ([CC-MIXVALVE](https://www.codechef.com/problems/MIXVALVE)) | **Rating:** 1899 | **File:** `mixingValves.js`

## Core Intuition
- Let $t_v$ be the opening time of valve $v$ (connecting beakers $v$ and $v+1$). Chemical $j$ reaches beaker $i$ iff the valves along the path from $j$ to $i$ open in strictly increasing time order.
- Consequently, for each adjacent valve pair $(v, v+1)$, the relative order between $t_v$ and $t_{v+1}$ is uniquely forced by $S_{v+2}[v]$ and $S_v[v+2]$:
  - $t_v < t_{v+1} \iff S_{v+2}[v] = 1 \text{ and } S_v[v+2] = 0$.
  - $t_{v+1} < t_v \iff S_v[v+2] = 1 \text{ and } S_{v+2}[v] = 0$.
  - If $S_{v+2}[v] = S_v[v+2]$, no valid order exists (`NO`).
- Since these constraints only relate adjacent valves on a path graph, the constraint graph is acyclic. Topological sort (Kahn's algorithm) produces a candidate permutation `ord` of $1 \dots N-1$.
- Every valid process keeps each beaker's contents as a contiguous interval $[L_i, R_i]$. Simulating `ord` in $O(N)$ gives $[L_i, R_i]$, which we verify against all $N \times N$ entries of $S$ in $O(N^2)$.

## Complexity
- **Time:** $O(N^2)$ per test case ($\sum N^2 \le 4 \cdot 10^6$).
- **Space:** $O(N^2)$ to store the input strings.

## Edge Cases
- Non-contiguous `1`s in a row (e.g. Sample 5) or missing adjacent exchanges are caught by the final $O(N^2)$ verification.
- Output 1-based valve indices $1 \dots N-1$.
