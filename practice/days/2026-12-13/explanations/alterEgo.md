# Alter Ego (CodeChef CC-ALT)

## Core Intuition
- Each pair $(A_i, A_{i+N/2})$ maps to $p_i = A_i + A_{i+N/2}$ and $q_i = |A_i - A_{i+N/2}|$.
- Note $\sum A = \sum p_i$, and $(p_i, q_i)$ yields integers $A_i = (p_i + q_i)/2$, $A_{i+N/2} = (p_i - q_i)/2$ iff $p_i \equiv q_i \pmod 2$.
- Thus, both even and odd counts in $B$ must be even (else `-1`).
- Sort evens and odds descending; pair the largest half of each parity as $p_i$ with the smallest half as $q_i$, maximizing $\sum p_i$ with $A_i \ge 0$.

## Complexity
- **Time:** $O(N \log N)$ per test case
- **Space:** $O(N)$

## Edge Cases
- Odd count of evens/odds outputs `-1`.
- $p_i = q_i$ yields $A_{i+N/2} = 0$.
