# Grid Path (Easy) (CodeChef CC-GRIDPATHEZ)

## Core Intuition
- A right-down path in a $2 \times N$ grid moves right in row 1 to some column $k \in [1, N]$, steps down, and moves right in row 2 from $k$ to $N$.
- Row 1 needs $k$ `1`s shifted to the leftmost $k$ cells, costing `pref1[k]`.
- Row 2 needs $N - k + 1$ `1`s shifted to the rightmost $N - k + 1$ cells, costing `pref2[N - k + 1]`.
- Minimize `pref1[k] + pref2[N - k + 1]` over valid $k$ ($k \le c_1$ and $N - k + 1 \le c_2$), or output `-1`.

## Complexity
- **Time:** $O(N)$ per test case
- **Space:** $O(N)$ using `Float64Array`

## Edge Cases
- Insufficient `1`s $\to -1$.
- Prefix swap costs can exceed $2^{31} - 1$ for $N = 2 \cdot 10^5$, so `Float64Array` avoids 32-bit overflow.
