# Deleting Divisors (Codeforces 1537D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [1537D](https://codeforces.com/problemset/problem/1537/D)
- **Difficulty / Rating:** 1700
- **Tags:** games, math, number theory
- **Solution File:** `deletingDivisors.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Odd States Always Lose:** If $n$ is odd and has a proper divisor $d > 1$, then $d$ is odd and $n - d$ is even. Furthermore, $\gcd(n - d, d) = d > 1$, so $n - d$ has an odd divisor $> 1$ and cannot be a power of 2.
2. **Even Non-Powers of 2 Always Win:** Any even $n$ that is not a power of 2 has an odd prime factor $p > 1$. Subtracting $p$ yields an odd number $n - p \ge 3$, which is a losing state for the opponent.
3. **Powers of 2 ($n = 2^k$):** Any move other than $2^{k-1}$ leaves an even non-power-of-2 (winning for the opponent). Subtracting $2^{k-1}$ transitions to $2^{k-1}$. By induction, $2^k$ is losing iff $k$ is odd ($n=2, 8, 32, \dots$), and winning iff $k$ is even ($n=4, 16, \dots$).

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(1)$ per testcase | Parity check plus at most $\log_2 n \le 30$ bit shifts when $n$ is a power of 2. |
| **Space Complexity** | $O(t)$ | Output buffer for $t \le 10^4$ testcases. |

---

## 4. Edge Cases & Boundary Conditions
- **$n = 1$:** Odd, no moves, outputs `Bob`.
- **$n = 2$:** $2^1$ (odd exponent), no proper divisors, outputs `Bob`.
- **$n = 2^{29} \le 10^9$:** Bitwise `(n & (n - 1)) === 0` is safe in 32-bit JS bitwise arithmetic for $n \le 10^9 < 2^{30}$.
