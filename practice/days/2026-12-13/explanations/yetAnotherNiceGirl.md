# Yet Another Nice Girl (CodeChef CC-ARRGAME2)

- **ID:** CC-ARRGAME2 | **Rating:** 1909 | **File:** `solutions/yetAnotherNiceGirl.js`

## Core Insight
By linearity of expectation over all $N$ random turns, the expected number of wins is $\frac{1}{N} \sum_{i,j} [A_i^{B_j} > B_j^{A_i}]$. Taking logarithms reduces $x^y > y^x$ to $\frac{\ln x}{x} > \frac{\ln y}{y}$, which increases on $[1, 3]$ and decreases on $[3, \infty)$ with $2^4 = 4^2$. Sorting $B$ allows $O(\log N)$ binary search per $A_i$.

## Complexity
- **Time:** $O(N \log N)$ per test case.
- **Space:** $O(N)$.

## Edge Cases
- Special handling for $x \in \{1, 2, 3, 4\}$ and $y = 1$ (where $x > 1$ always beats $y = 1$).
