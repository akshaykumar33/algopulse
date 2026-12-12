# Frequal (CodeChef CC-FREEQ)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-FREEQ](https://www.codechef.com/problems/FREEQ)
- **Difficulty / Rating:** 1854
- **Tags:** codechef, constructive, number-theory
- **Solution File:** `frequal.js`
- **Starter Template:** `templates/codechef.js`

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. **Divisor-Frequency Upper Bound:** Only $1$ has $d(1) = 1$ divisor; every integer $x \ge 2$ has $d(x) \ge 2$ divisors. Thus at most one distinct value can appear once, and all other distinct values must appear at least twice, bounding the number of distinct elements by $\lfloor (N + 1) / 2 \rfloor$.
2. **Tight Construction:** Every prime $p$ has $d(p) = 2$ divisors. If $N$ is odd, place one `1` and $(N - 1)/2$ distinct primes twice each; if $N$ is even, place $N / 2$ distinct primes twice each.
3. **Prime Range Check:** Since $N \le 2 \cdot 10^4$, at most $10^4$ primes are needed, and the $10000$-th prime is $104729 \ll 10^6$.

```mermaid
flowchart TD
    A[Sieve primes up to 120000] --> B{N odd?}
    B -- Yes --> C[Emit 1 once, N--]
    B -- No --> D[Skip 1]
    C --> E[Emit distinct primes p twice each until length N]
    D --> E
```

## 3. Algorithmic Complexity
| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(P \log \log P + \sum N)$ | Sieve once up to $1.2 \cdot 10^5$, then $O(N)$ per test. |
| **Space Complexity** | $O(P + N)$ | Sieve array and result buffer. |

## 4. Edge Cases & Boundary Conditions
- **$N = 1$:** Outputs `1` (1 distinct element).
- **Value Limit:** All outputs strictly satisfy $1 \le A_i \le 10^6$.
