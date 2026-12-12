# Knight Fork (CodeChef CC-KFORK)

- **Platform:** CodeChef ([CC-KFORK](https://www.codechef.com/problems/KFORK)) | **Rating:** 1914 | **File:** `knightFork.js`

## Core Intuition
- A square $(r, c)$ is safe from all White Queens iff no Queen shares row $r$, column $c$, main diagonal $r - c$, or anti-diagonal $r + c$ (even if Queens block each other, the closest Queen along any shared line directly attacks $(r, c)$).
- For each of the $M$ Queens, mark its row, column, and two diagonals, and increment an $N \times N$ `Uint8Array` attack counter for its $\le 8$ knight-move neighbors.
- Count squares $(r, c)$ that are unattacked on all four line arrays and have knight attack count $\ge 2$.

## Complexity
- **Time:** $O(N^2 + M)$ per test case ($T \le 10, N \le 1000$).
- **Space:** $O(N^2)$ using `Uint8Array`.

## Edge Cases
- $M = 0$ outputs `0`.
- Queen coordinates are 1-based (`1..N`).
