# Pizza With 3n Slices (LeetCode LC-1388)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1388](https://leetcode.com/problems/pizza-with-3n-slices/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `pizzaWith3nSlices.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
- Picking a slice removes its two circular neighbors, so any valid sequence of $n$ picks is a set of $n$ pairwise non-adjacent slices on the circle of length $3n$; conversely, any non-adjacent set of size $n$ is achievable by always picking a slice next to at least one gap of size $\ge 2$.
- Break the circle into two linear subproblems of length $3n - 1$: `slices[0..3n-2]` and `slices[1..3n-1]`, taking the maximum sum of $n$ non-adjacent elements.
- Solve each linear subproblem with space-optimized DP: `cur[j] = max(p1[j], p2[j - 1] + v)`.

---

## 3. Complexity

| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(n^2)$ | Two linear DP passes over $3n - 1$ elements choosing up to $n$ slices ($3n \le 500$). |
| **Space Complexity** | $O(n)$ | Three rolling `Int32Array` buffers of size $n + 1$. |
| **Numeric Range** | $\le 5 \cdot 10^5$ | Sum of $n \le 167$ slices of size $\le 1000$ fits in `Int32Array`. |

---

## 4. Edge Cases
- **$n = 1$ (3 slices):** Both linear ranges have length 2 and together cover all 3 elements, returning the maximum slice.
- **Circular wrap-around:** Separating `[0..m-2]` and `[1..m-1]` prevents simultaneously picking `0` and `m - 1`.
