# Chef and Triangles (CodeChef CC-MAKETRI)

- **Platform:** CodeChef ([CC-MAKETRI](https://www.codechef.com/problems/MAKETRI)) | **Rating:** 1854 | **File:** `chefAndTriangles.js`

## Core Intuition
- Two strands $a \le b$ form a non-degenerate triangle with $X$ iff $b - a + 1 \le X \le a + b - 1$.
- Sort array $A$ in ascending order using `BigUint64Array.prototype.sort()`. For any pair $i < j$, $A_i \le A_{j-1}$ implies:
  $$[A_j - A_i + 1, A_j + A_i - 1] \subseteq [A_j - A_{j-1} + 1, A_j + A_{j-1} - 1].$$
  Hence only the $N - 1$ adjacent pairs need to be considered.
- Moreover, the right endpoints $r_i = A_{i+1} + A_i - 1$ are already non-decreasing, so scanning from $i = N - 2$ down to $0$ merges overlapping intervals in $O(N)$ without a second sort. Intersect each merged interval with $[L, R]$.

## Complexity
- **Time:** $O(N \log N)$ for sorting $A$ ($N \le 10^6$).
- **Space:** $O(N)$ using `BigUint64Array`.

## Edge Cases
- Single test case input (no $T$).
- $L, R, A_i \le 10^{18}$ require `BigInt` / `BigUint64Array` (note $2 \cdot 10^{18} < 2^{64}-1$).
