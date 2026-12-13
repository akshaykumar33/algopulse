# Distinct Numbers (CodeChef CC-DISKMOV)

- **ID:** CC-DISKMOV | **Rating:** 1912 | **File:** `solutions/distinctNumbers.js`

## Core Insight
Either we never pick an unused number exceeding $M_0 = \max(A)$ (feasible iff at least $K$ unused integers exist below $M_0$, taking the $K$ smallest unused values), or we first pick $2N$ (if $2N \notin A$) for $0$ score so $\max(A)$ becomes $2N$ and then take the $K - 1$ smallest unused integers. Taking the maximum of both strategies is optimal.

## Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$.

## Edge Cases
- $2N$ already in $A$ disables the second option; $K = N$ with small $M_0$ forces the second option.
