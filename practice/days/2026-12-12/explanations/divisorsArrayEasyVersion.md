# Divisors Array (Easy Version) (CodeChef CC-DIVISORS2)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-DIVISORS2](https://www.codechef.com/problems/DIVISORS2)
- **Difficulty / Rating:** 1907
- **Tags:** codechef, number-theory, sieve
- **Solution File:** `divisorsArrayEasyVersion.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Legendre's Formula for $M!$:** For each prime $p \le M$, its exponent in $M!$ is $e_p = \sum_{k \ge 1} \lfloor M / p^k \rfloor$. Thus $F(M!) = \prod_{p \le M} (e_p + 1) \pmod{10^9 + 7}$.
2. **Incremental Update per $A_i$:** Factorizing $A_i \le 10^5$ via precomputed smallest prime factor `spf` yields prime powers $q^c$. If $q \le M$, replace the factor $(e_q + 1)$ in $F(M!)$ by $(e_q + c + 1)$ using precomputed modular inverses `inv[e_q + 1]`; if $q > M$, simply multiply by $(c + 1)$.

```mermaid
flowchart TD
    A[Sieve spf up to 1e5 & compute expM p for p <= M] --> B[Compute base = prod expM p + 1 mod 1e9+7]
    B --> C[Factorize each A i with spf]
    C --> D[Adjust base using inv expM p + 1 and expM p + c + 1]
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(A_{\max} \log \log A_{\max} + N \log A_{\max})$ | Each $A_i \le 10^5$ has at most $6$ distinct prime factors. |
| **Space Complexity** | $O(A_{\max} + N)$ | `spf` table and output array. |

## 4. Edge Cases & Boundary Conditions
- **Single Testcase:** Input has no $T$, starts directly with $N$ and $M$.
- **$A_i = 1$:** Inner factorization loop is skipped, outputting `base`.
