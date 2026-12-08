# FIND A and B (CodeChef CC-FINDK3)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-FINDK3](https://www.codechef.com/problems/FINDK3)
- **Difficulty / Rating:** 802
- **Tags:** codechef
- **Solution File:** `fINDAAndB.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Rearrange `(X, Y, Z)` into `(A, B)` where `A` is product of two and divisible by `B` (third element).

### Key Observations
1. There are only 3 choices for the single divisor `B` (`z`, `y`, or `x`), fixing `A` as the product of the remaining two.
2. Check `(x * y) % z === 0`, `(x * z) % y === 0`, and `(y * z) % x === 0` in order; output `-1` if none divides.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Check product pairs against remaining element modulo 0"]
    B --> C["Match found -> print A and B"]
    C --> D["None divides -> print -1"]
```

---

## 3. Complexity
- **Time Complexity:** $O(1)$ per test case
- **Space Complexity:** $O(1)$

---

## 4. Edge Cases & Boundary Conditions
- Pairwise coprime primes return `-1`
- Duplicate values allow valid pairs cleanly

---

## 5. Reference Implementation
- Practice solution: [solutions/fINDAAndB.js](../solutions/fINDAAndB.js)
- Standalone mirror: [`solutions/fINDAAndB.js`](../../../../solutions/fINDAAndB.js)
