# Lexicographically Largest (Codeforces 1930C)

- **ID:** 1930C | **Rating:** 1700 | **File:** `solutions/lexicographicallyLargest.js`

## Core Insight
Each element $a_i$ can contribute at most $c_i = a_i + i$ (and at least $a_i + 1$). Sorting $c_i$ descending and greedily assigning $\min(\text{prev} - 1, c_i)$ ensures $n$ strictly decreasing distinct values (all $\ge a_i + 1$) that maximize $b$ lexicographically and are always realizable by deleting elements in an appropriate order.

## Complexity
- **Time:** $O(n \log n)$ per test case
- **Space:** $O(n)$
