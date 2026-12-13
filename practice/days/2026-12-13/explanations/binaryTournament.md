# Binary Tournament (CodeChef CC-BINTOUR)

## Core Intuition
- Let $N = 2^K$ and $H = N / 2 = 2^{K-1}$. Knight $s$ reaches the final iff it is the strongest knight in its half.
- If $s < H$, fewer than $H - 1$ weaker knights exist, so the answer is `0`.
- Otherwise, pick which half ($2$ ways), choose $H - 1$ weaker knights for $s$'s half ($\binom{s-1}{H-1}$), and permute both halves ($H! \cdot H!$): $2 \cdot H \cdot H! \cdot \frac{(s-1)!}{(s-H)!} \pmod{10^9 + 9}$.

## Complexity
- **Time:** $O(N + \log(\text{MOD}))$
- **Space:** $O(N)$

## Edge Cases
- Modulo is $10^9 + 9$ (not $10^9 + 7$).
- 16-bit split multiplication keeps intermediate products below $9 \cdot 10^{15}$ without `BigInt`.
