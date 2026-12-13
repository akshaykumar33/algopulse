# Split And Differ (CodeChef CC-SPLDIF)

- **ID:** CC-SPLDIF | **Rating:** 1922 | **File:** `solutions/splitAndDiffer.js`

## Core Insight
Decomposing $x = A_i$ into a valid block of length $\le 3$ only requires candidate shapes `[1]` ($x=1$), `[2]` ($x=2$), `[3], [1,2], [2,1]` ($x=3$), and `[x], [1,x-1], [x-1,1], [1,x-2,1]` ($x \ge 4$). Tracking reachable ending values (at most 4 per step) via DP recovers a valid $B$ with $K \le 3N$ whenever no two `1`s or two `2`s are adjacent.

## Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$.

## Edge Cases
- Adjacent `1 1` or `2 2` outputs `-1`. Single-element arrays always succeed.
