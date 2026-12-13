# Restaurant Rating (CodeChef CC-RRATING)

## Core Intuition
- Maintain the largest $\lfloor n/3 \rfloor$ ratings in a min-heap `minH` and the remaining $n - \lfloor n/3 \rfloor$ ratings in a max-heap `maxH`.
- Invariant: every element in `minH` is $\ge$ every element in `maxH`, and `minH.size === Math.floor(n / 3)`.
- On insert `1 x`, push to `minH` if `x >= minH[0]`, else `maxH`, then rebalance sizes by moving heap roots.
- On query `2`, return `minH[0]`, or `"No reviews yet"` when $n < 3$.

## Complexity
- **Time:** $O(N \log N)$
- **Space:** $O(N)$ using `Int32Array`

## Edge Cases
- Queries before $3$ reviews exist output `No reviews yet`.
- Ratings up to $10^9$ fit safely in `Int32Array`.
