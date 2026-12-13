# Devu and binary String (CodeChef CC-DEVSTR)

- **ID:** CC-DEVSTR | **Rating:** 1892 | **File:** `solutions/devuAndBinaryString.js`

## Core Insight
For $K = 1$, only alternating strings `0101...` and `1010...` are valid, so we pick the closer one. For $K \ge 2$, maximal runs of length $L > K$ are independent: flipping every $(K+1)$-th character inside the run (shifting the last flip one step left if $(K+1) \mid L$) breaks all runs to $\le K$ without touching run boundaries using the lower bound $\lfloor L / (K+1) \rfloor$ flips.

## Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$.

## Edge Cases
- $K = 1$ requires global alternating check; $L \equiv 0 \pmod{K+1}$ with $K \ge 2$ avoids boundary merges.
