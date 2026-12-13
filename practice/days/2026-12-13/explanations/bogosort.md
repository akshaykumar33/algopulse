# Bogosort (CodeChef CC-BOGOSORT)

- **ID:** CC-BOGOSORT | **Rating:** 1884 | **File:** `solutions/bogosort.js`

## Core Insight
Let $E_n$ be the expected shuffles when $n$ unfixed elements remain ($a_1 \ne 1, a_n \ne n$). Shuffling $n$ elements uniformly leaves an unfixed middle of length $k \in \{2, \dots, n\}$ in $(n - k + 1) g(k)$ ways, where $g(k) = (k-2)!(k^2 - 3k + 3)$ counts permutations with $\pi(1) \ne 1$ and $\pi(k) \ne k$.
Maintaining prefix sums $S_n = \sum_{k=2}^{n-1} (n - k + 1) g(k) E_k$ and $T_n = \sum_{k=2}^{n-1} g(k) E_k$ yields $E_n$ in exact `BigInt` reduced fractions up to $\max N \le 150$.

## Complexity
- **Time:** $O(\max N)$ rational additions with `BigInt` GCD.
- **Space:** $O(\max N)$.

## Edge Cases
- Denominator $1$ (such as $n = 2 \implies 2$) is printed as an integer without `/1`.
