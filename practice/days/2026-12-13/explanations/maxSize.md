# Max Size (CodeChef CC-MXSZ)

- **ID:** CC-MXSZ | **Rating:** 1896 | **File:** `solutions/maxSize.js`

## Core Insight
Process queries offline sorted by prefix length $X$, maintaining value counts and value sums in two Fenwick trees over $[1, N]$. For each query $(X, Y)$, binary lifting on the sum Fenwick tree finds the largest threshold $v$ whose total sum $\le Y$, and any remaining budget $Y - \text{sum}(v)$ greedily takes up to $\lfloor (Y - \text{sum}(v)) / (v + 1) \rfloor$ copies of $v + 1$.

## Complexity
- **Time:** $O((N + Q) \log N)$.
- **Space:** $O(N + Q)$ using `Int32Array` and `Float64Array` (safe up to $N^2 = 4 \cdot 10^{10}$).

## Edge Cases
- Single test case (no $T$ in input); $Y < \min A$ returns `0`.
