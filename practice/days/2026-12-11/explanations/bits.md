# Bits (Codeforces 484A)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [484A](https://codeforces.com/problemset/problem/484/A)
- **Difficulty / Rating:** 1700
- **Tags:** bitmasks, constructive algorithms
- **Solution File:** `bits.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Greedy Lowest Zero-Bit Flipping:** Starting at $x = l$, the operation `x | (x + 1)` turns the lowest `0`-bit of $x$ into `1` while leaving all other bits unchanged.
2. **Optimality & Tie-Breaking:** Let $p$ be the highest bit where $l$ and $r$ differ ($l_p = 0, r_p = 1$). Turning on bits $0 \dots p-1$ keeps $x < r$ and maximizes popcount below bit $p$ with the smallest numerical value. If $r$ also has all bits $0 \dots p$ equal to `1`, setting bit $p$ yields $x = r \le r$ with one extra `1`-bit.
3. **Loop Termination:** Repeating `x |= x + 1n` while `(x | (x + 1n)) <= r` hits the exact optimal smallest $x$ in at most $60$ steps.

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(n \log r)$ | At most $60$ iterations per query for $r \le 10^{18}$. |
| **Space Complexity** | $O(n)$ | Output buffer for $n \le 10^4$ queries. |

---

## 4. Edge Cases & Boundary Conditions
- **$l = r$:** Loop executes 0 times and outputs $l$.
- **$l = 0, r = 0$:** Outputs `0`.
- **64-bit values ($r \le 10^{18}$):** Uses `BigInt` (`1n`, bitwise ops) because $10^{18} > 2^{53} - 1$.
