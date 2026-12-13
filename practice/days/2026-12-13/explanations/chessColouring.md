# Chess Colouring (CodeChef CC-CHESSCOLOUR)

## Core Intuition
- On an $N \times N$ grid ($N \ge 2$):
  - If $N$ is even, every row and column tiles into $N/2$ dominoes, forcing all $N^2/2$ black squares onto one chessboard color class (`2` ways).
  - If $N$ is odd, $\lfloor N^2/2 \rfloor = (N^2 - 1)/2$: either take the smaller color class ($1$ way) or pick $(N^2 - 1)/2$ squares from the larger color class of size $(N^2 + 1)/2$ ($\frac{N^2 + 1}{2}$ ways), totaling $\frac{N^2 + 3}{2}$.

## Complexity
- **Time:** $O(1)$ per test case
- **Space:** $O(1)$

## Edge Cases
- Odd $N$ up to $10^9$ gives $(N^2 + 3)/2 \approx 5 \cdot 10^{17} > 2^{53} - 1$, requiring `BigInt`.
