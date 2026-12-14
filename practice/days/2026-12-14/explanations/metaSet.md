# Meta-set (Codeforces 1735D)

- **ID:** 1735D | **Rating:** 1700 | **File:** `solutions/metaSet.js`

## Core Insight
Any two cards uniquely determine the third card needed to form a set, so two distinct sets in a 5-card group can share at most one card and must share exactly one "center" card $X$. Thus a meta-set uniquely corresponds to a center card $X$ and an unordered pair of sets containing $X$. Encoding cards in base $3$ ($3^{20} < 2^{32}$) and enumerating pairs $(i, j)$ counts sets per card, yielding $\sum_i \binom{\text{cnt}[i]}{2}$.

## Complexity
- **Time:** $O(n^2 k)$
- **Space:** $O(n k)$
