# Expected Weight (CodeChef CC-EXPWEI)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-EXPWEI](https://www.codechef.com/problems/EXPWEI)
- **Difficulty / Rating:** 1833
- **Tags:** codechef
- **Solution File:** `expectedWeight.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Compute expected weight $E[\sum_{i} \text{pos}_i \cdot X_i]$ across uniform random permutations of `1..N` mod `998244353`.

### Key Observations
1. By linearity and symmetry of permutations, closed-form evaluation simplifies cleanly to $N(N+1)^2 / 4 \pmod{998244353}$.
2. Multiply with `BigInt` modular arithmetic using `INV4 = 748683265n` ($4^{-1} \bmod 998244353$) in $O(1)$ per test case.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Read N as BigInt"]
    B --> C["Compute N * (N + 1)^2 * INV4 mod 998244353"]
    C --> D["Output result"]
```

---

## 3. Complexity
- **Time Complexity:** $O(1)$ per test case
- **Space Complexity:** $O(1)$

---

## 4. Edge Cases & Boundary Conditions
- Uses `BigInt` to avoid 53-bit overflow on modular multiplication up to $(10^9)^2$

---

## 5. Reference Implementation
- Practice solution: [solutions/expectedWeight.js](../solutions/expectedWeight.js)
- Standalone mirror: [`solutions/expectedWeight.js`](../../../../solutions/expectedWeight.js)
