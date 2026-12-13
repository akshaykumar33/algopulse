# Delete For Fun (CodeChef CC-BDBD)

- **ID:** CC-BDBD | **Rating:** 1873 | **File:** `solutions/deleteForFun.js`

## Core Insight
Deleted elements form a single contiguous cyclic interval, so remaining elements form a linear arc whose two endpoints are the two valid choices at each step. Move 1 must pick $S_K = 1$ (else `-1`) and move 2 (even) must pick a `0` neighbor (else `-1`). From move 3 (odd) onward, pairing consecutive `(odd, even)` moves always succeeds: if either end is `1`, take it on odd ($+1 \implies \text{score} \ge 2$) and any end on even; if both ends are `0`, take left on odd and right on even.

## Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$.

## Edge Cases
- $N = 2$ with `11` fails at move 2; $S_K = 0$ fails at move 1.
