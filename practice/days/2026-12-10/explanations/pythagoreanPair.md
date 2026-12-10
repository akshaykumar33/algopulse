# Pythagorean Pair (CodeChef CC-PYTHAGORAS)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-PYTHAGORAS](https://www.codechef.com/problems/PYTHAGORAS)
- **Difficulty / Rating:** 1862
- **Tags:** codechef, number-theory, math
- **Solution File:** `pythagoreanPair.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Factoring Powers of 2:** Write $N = 2^e \cdot M$ where $M \le 10^5$ is the largest odd divisor of $N$. Let $e = 2q + r$ with $r \in \{0, 1\}$.
2. **Reduction to $2^r M \le 2 \cdot 10^5$:** By Fermat's theorem on sums of two squares, $N$ is a sum of two squares iff every prime $p \equiv 3 \pmod 4$ has an even exponent in $N$, which depends solely on $M$ and is unaffected by powers of $2$. If $2^r M = a^2 + b^2$, then $N = (2^q a)^2 + (2^q b)^2$.
3. **Precomputed Table:** Precompute all $a^2 + b^2 \le 2 \cdot 10^5$ ($0 \le a \le b \le 447$, $\approx 7.8 \cdot 10^4$ pairs) for $O(1)$ lookup per test case after stripping $2^{2q}$.

---

## 3. Algorithmic Complexity
| Dimension | Bound | Rationale |
|---|---|---|
| **Time Complexity** | $O(M_{\max} + T \log N)$ | One-time table build up to $2 \cdot 10^5$, then $O(\log N)$ halving per query. |
| **Space Complexity** | $O(M_{\max})$ | Two `Int32Array` lookup tables of size $2 \cdot 10^5 + 1$. |

---

## 4. Edge Cases & Boundary Conditions
- **$N \le 10^{15}$ exceeds 32-bit integers:** Never use JS bitwise `n & 1` or `n >> 1` or `a << q` (which truncate to 32-bit signed integers); use `n % 2`, `n /= 2`, and `2 ** q`.
- **Squares ($M = 1, r = 0$):** $1 = 0^2 + 1^2 \implies (2^q, 0)$.
