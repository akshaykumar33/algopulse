# Subsequence 2 (CodeChef CC-SUB2)

- **ID:** CC-SUB2 | **Rating:** 1895 | **File:** `solutions/subsequence2.js`

## Core Insight
Summing $\sum_{L \le R} f(A[L, R]) = \sum_{k=1}^{N} \#\{(L, R) : [1..k] \text{ is a subseq of } A[L, R]\}$. For each $k$, active endpoints of $[1..k-1]$ advance monotonically to the first occurrence of $k$ strictly after them via a two-pointer merge over linked occurrence lists, accumulating $w \cdot (N - y + 1)$ per bucket.

## Complexity
- **Time:** $O(N)$ per test case.
- **Space:** $O(N)$ auxiliary.

## Edge Cases
- Missing `1` immediately returns `0`. Total answer is $\le N(N+1)(N+2)/6 \approx 1.33 \cdot 10^{15}$, exact in JS `Number`.
