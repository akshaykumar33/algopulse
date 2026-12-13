# ABC Conjecture (CodeChef CC-ABCC)

- **ID:** CC-ABCC | **Rating:** 1890 | **File:** `solutions/aBCConjecture.js`

## Core Insight
The operation never moves `b`, and swaps an `a` left of some `b` with a `c` right of that `b`. Let $P$ be indices where $A_i = \text{a}, B_i = \text{c}$ and $Q$ be indices where $A_i = \text{c}, B_i = \text{a}$ in increasing order. Reachability holds iff all `b` positions match, $|P| = |Q|$, and for each $r$, $P_r < Q_r$ with at least one `b` strictly between $P_r$ and $Q_r$.

## Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$.

## Edge Cases
- Identical strings with zero mismatches return `Yes`; mismatched `b` positions return `No`.
