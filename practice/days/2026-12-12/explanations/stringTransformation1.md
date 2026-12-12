# [1383A — String Transformation 1](https://codeforces.com/problemset/problem/1383/A)

**Platform:** Codeforces | **Rating / Difficulty:** 1600 | **Tags:** dsu, graphs, greedy, sortings, strings, trees

## 1. Intuition & Core Invariant
Every move strictly increases chosen characters ($x \to y$ with $x < y$). Thus if $A_i > B_i$ at any position $i$, transformation is impossible (`-1`).
When $A_i \le B_i$ everywhere, consider the greedy move at the smallest character $x$ with unresolved targets $y_1 < y_2 < \dots < y_r$: moving all such $x$ to $y_1$ resolves $(x, y_1)$ and replaces edges $(x, y_j)$ with $(y_1, y_j)$, isolating $x$ while keeping the remaining connected component intact.
Thus each connected component of size $k$ in the undirected graph of pairs $(A_i, B_i)$ requires exactly $k - 1$ moves, giving a total of $20 - \text{components}$.

## 2. Algorithm Walkthrough
1. Initialize a DSU over the 20 alphabet letters `0..19` with `comp = 20`.
2. Scan $i = 0..n-1$:
   - If `A[i] > B[i]`, output `-1`.
   - If `A[i] < B[i]`, union `A[i]` and `B[i]` and decrement `comp` when two components merge.
3. Output `20 - comp`.

## 3. Complexity
- **Time Complexity:** $O(n + 20 \alpha(20))$ per testcase.
- **Space Complexity:** $O(20)$.

## 4. Reference Solution
See `solutions/stringTransformation1.js`.
