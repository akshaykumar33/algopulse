# Chef and Strange Formula (CodeChef CC-STFM)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-STFM](https://www.codechef.com/problems/STFM)
- **Difficulty / Rating:** 1817
- **Tags:** codechef, number-theory, math
- **Solution File:** `chefAndStrangeFormula.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Telescoping Factorial Sum:** Using $k \cdot k! = (k + 1)! - k!$, the sum telescopes:
   $$\sum_{k=1}^{x} k \cdot k! = (x + 1)! - 1$$
2. **Closed Form for $F(x)$:** Combining with $\sum_{k=1}^{x} k = \frac{x(x+1)}{2}$ yields:
   $$F(x) = (x + 1)! - 1 + \frac{x^2(x + 1)}{2}$$
3. **Modular Evaluation:**
   - For $x + 1 \ge m$, $(x + 1)! \equiv 0 \pmod m$. Otherwise precompute $k! \bmod m$ up to $\max_{x+1 < m}(x + 1) < m \le 10^7$.
   - Since $p_i \le 10^{18}$ exceeds $2^{53} - 1$, parse each $p_i$ as `BigInt`, divide the even factor among $x$ and $x + 1$ by $2n$, reduce modulo `BigInt(m)`, and multiply safely in `Number` ($m^2 \le 10^{14} \ll 9 \cdot 10^{15}$).

```mermaid
flowchart TD
    A[Read n, m and BigInt array p] --> B{m == 1?}
    B -- Yes --> C[Print 0]
    B -- No --> D[Precompute fact up to maxNeed < m]
    D --> E[For each x: fact x+1 - 1 + x^2 * x+1 / 2 mod m]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(\min(m, \max p) + n)$ | At most $m \le 10^7$ factorial steps plus $O(n)$ queries. |
| **Space Complexity** | $O(n + \min(m, \max p))$ | Stores $p_i$ and `Int32Array` factorial table. |

## 4. Edge Cases & Boundary Conditions
- **Single Testcase:** Input has no $T$.
- **$m = 1$:** Returns `0` immediately.
- **$p_i \le 10^{18}$:** Parsed as `BigInt` before modular reduction to avoid precision loss.
