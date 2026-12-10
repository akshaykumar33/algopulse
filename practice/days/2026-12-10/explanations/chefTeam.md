# Chef team (CodeChef CC-CHEFTEAM)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-CHEFTEAM](https://www.codechef.com/problems/CHEFTEAM)
- **Solution File:** `chefTeam.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Mathematical Rationale
The number of ways to choose $K$ subordinates out of $N$ is the binomial coefficient $\binom{N}{K}$.
1. **Symmetry & Bounds:** If $K > N$, the answer is $0$. Otherwise replace $K$ with $\min(K, N - K)$.
2. **Iteration Bound:** Because $\binom{N}{K} < 2^{64}$ and $\binom{68}{34} > 2^{64}$, any valid pair with $0 \le K \le N$ satisfies $\min(K, N - K) \le 33$.
3. **Exact `BigInt` Multiplicative Formula:** Using arbitrary-precision `BigInt`, compute:
   $$\binom{N}{K} = \prod_{i=0}^{K-1} \frac{N - i}{i + 1}$$
   Because intermediate products are exact integers at every step (the prefix product up to $i$ equals $\binom{N}{i}$ and $\binom{N}{i}(N-i)$ is divisible by $i+1$), no precision loss or 64-bit overflow can occur.

---

## 3. Algorithmic Complexity
- **Time Complexity:** $O(\min(K, N - K)) \le 33$ `BigInt` operations per test case.
- **Space Complexity:** $O(1)$ auxiliary.

---

## 4. Edge Cases & Boundary Conditions
- $K > N$: must output `0`.
- $N = 2^{64} - 1, K = 1$ or $K = N - 1$: $N$ exceeds JS safe integer `9e15`, requiring `BigInt` input parsing and arithmetic.
- $N = 0, K = 0$: outputs `1`.

---

## 5. Reference Implementation
`solutions/chefTeam.js`
