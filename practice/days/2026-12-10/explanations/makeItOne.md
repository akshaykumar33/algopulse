# Make It One (CodeChef CC-MAKE_IT_ONE)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MAKE_IT_ONE](https://www.codechef.com/problems/MAKE_IT_ONE)
- **Difficulty / Rating:** 1886
- **Tags:** codechef, constructive, number-theory, gcd
- **Solution File:** `makeItOne.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Adjacent Coprimality:** For any integer $x$, $\gcd(x, x + 1) = 1$.
2. **Even Length $N = R - L + 1$:** Pair and swap consecutive numbers: $(L+1, L), (L+3, L+2), \dots, (R, R-1)$. Every position has $\gcd(x, x\pm 1) = 1$.
3. **Odd Length $N \ge 3$:**
   - **Even $L$ (and even $R$):** There are $(N+1)/2$ even numbers and $(N-1)/2$ odd numbers. Every even number must be paired with an odd number (otherwise $\gcd \ge 2$), which is impossible by the pigeonhole principle $\implies -1$.
   - **Odd $L$:** Start with the 3-cycle $[L+2, L, L+1]$ on $[L, L+1, L+2]$: since $L$ is odd, $\gcd(L, L+2) = \gcd(L, 2) = 1$, and $\gcd(L+1, L) = \gcd(L+2, L+1) = 1$. Pair-swap the remaining even-length suffix $[L+3 \dots R]$.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(N)$ per test case ($O(\sum N)$ total) | Direct linear construction. |
| **Space Complexity** | $O(N)$ | Output array of length $N$. |

---

## 4. Edge Cases & Boundary Conditions
- **$L = 1, R = 2$ ($N=2$):** Outputs `2 1`.
- **$N = 3$, even $L$ (e.g. $[2, 3, 4]$):** Two evens (`2, 4`), one odd (`3`) $\to$ `-1`.
