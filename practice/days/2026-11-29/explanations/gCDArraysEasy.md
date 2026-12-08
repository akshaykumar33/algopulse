# GCD Arrays (Easy) (CodeChef CC-GCDARR)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-GCDARR](https://www.codechef.com/problems/GCDARR)
- **Difficulty / Rating:** 1863
- **Tags:** codechef
- **Solution File:** `gCDArraysEasy.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Count length-`N` arrays in `[1..M]^N` matching the target GCD pair condition modulo `998244353`.

### Key Observations
1. Apply Mobius inversion over divisors `d, e` up to `M <= 100` using precomputed sieve `mu[1..100]`.
2. For each squarefree pair `(d, e)` with `lcm(d, e) <= M`, combine counts of remaining positions via `modPow(floor(M / lcm(d, e)), N - 2)` and subtract global invalid divisor terms `mu[d] * floor(M / d)^N`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Precompute Mobius mu[1..100]"]
    B --> C["Precompute powers c^N and c^(N-2) mod 998244353"]
    C --> D["Combine Mobius divisor inclusion-exclusion terms"]
```

---

## 3. Complexity
- **Time Complexity:** $O(M^2 + M \log N)$ per test case
- **Space Complexity:** $O(M)$

---

## 4. Edge Cases & Boundary Conditions
- Skip `mu[d] === 0` and `lcm(d, e) > M`
- Double-normalize negative modulo results `((x % MOD) + MOD) % MOD`

---

## 5. Reference Implementation
- Practice solution: [solutions/gCDArraysEasy.js](../solutions/gCDArraysEasy.js)
- Standalone mirror: [`solutions/gCDArraysEasy.js`](../../../../solutions/gCDArraysEasy.js)
