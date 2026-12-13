# The Gray-Similar Code (CodeChef CC-GRAYSC)

## Core Intuition
- Adjacent elements satisfy $\text{popcount}(A_i \oplus A_{i+1}) = 1$ with $0 \le A_i < 2^{64}$, so each adjacent pair's XOR is $2^b$ for $0 \le b < 64$.
- For $n \ge 130$, there are $\lfloor n/2 \rfloor \ge 65$ disjoint adjacent pairs, so by the Pigeonhole Principle two pairs share the same $2^b$ and their 4 elements XOR to $0$.
- For $n < 130$, check in $O(n^3)$ using a `Set` of `BigInt` values whether $A_j \oplus A_k \oplus A_l$ equals some earlier $A_i$.

## Complexity
- **Time:** $O(1)$ for $n \ge 130$, $O(n^3)$ for $n < 130$
- **Space:** $O(n)$

## Edge Cases
- Values up to $2^{64} - 1$ require `BigInt`.
- Boundary $n = 4$ and $n = 129$ vs $n = 130$.
