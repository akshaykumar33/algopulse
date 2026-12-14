# Animals (Codeforces 35D)

- **ID:** 35D | **Rating:** 1700 | **File:** `solutions/animals.js`

## Core Insight
Keeping the animal arriving on day $i$ ($1$-indexed) consumes $w_i = c_i (n - i + 1)$ tons of food in total through day $n$. Sorting $w_i$ ascending and greedily taking the smallest weights within budget $X$ maximizes the number of kept animals.

## Complexity
- **Time:** $O(n \log n)$
- **Space:** $O(n)$
