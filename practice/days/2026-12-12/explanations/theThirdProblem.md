# [1699C — The Third Problem](https://codeforces.com/problemset/problem/1699/C)

**Platform:** Codeforces | **Rating / Difficulty:** 1700 | **Tags:** combinatorics, constructive algorithms, math

## 1. Intuition & Core Invariant
Place values $0, 1, \dots, n - 1$ into $b$ in increasing order while tracking the bounding interval $[L, R]$ of positions of $\{0, \dots, x - 1\}$ in $a$:
- $0$ is forced to $\text{pos}[0]$, so $L = R = \text{pos}[0]$.
- If $\text{pos}[x] \notin [L, R]$, any deviation from $\text{pos}[x]$ alters the MEX of $[L, \text{pos}[x]]$ or $[\text{pos}[x], R]$, so $x$ is fixed at $\text{pos}[x]$ and $[L, R]$ expands to include it.
- If $L < \text{pos}[x] < R$, all intervals containing $[L, R]$ already contain $0 \dots x$ regardless of where $x$ is placed inside $(L, R)$, while any interval missing $L$ or $R$ has MEX $< x$ anyway. Thus $x$ can occupy any of the $(R - L + 1 - x)$ remaining free slots inside $[L, R]$.

## 2. Algorithm Walkthrough
1. Record $\text{pos}[a_i] = i$ for $i = 0 \dots n - 1$.
2. Initialize $L = R = \text{pos}[0]$, `ans = 1`.
3. For $x = 1 \dots n - 1$: expand $L$ or $R$ if $\text{pos}[x] \notin [L, R]$; otherwise multiply `ans` by `(R - L + 1 - x)` modulo $10^9 + 7$.

## 3. Complexity
- **Time Complexity:** $O(n)$ per test case, $O(\sum n)$ total.
- **Space Complexity:** $O(n)$.

## 4. Reference Solution
See [theThirdProblem.js](file:///d:/pro/CP/practice/days/2026-12-12/solutions/theThirdProblem.js).
