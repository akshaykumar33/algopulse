# Kevin and Numbers (Codeforces 2061D)

## 1. Problem Overview
- **Platform:** Codeforces
- **Problem ID:** [2061D](https://codeforces.com/problemset/problem/2061/D)
- **Difficulty / Rating:** 1600
- **Tags:** bitmasks, data structures
- **Solution File:** `kevinAndNumbers.js`
- **Starter Template:** `templates/codeforces.js`

---

## 2. Core Intuition & Algorithm
Check if multiset `B` can be turned into `A` by repeatedly splitting `x` into `floor(x/2)` and `ceil(x/2)`.

### Key Observations
1. Every split preserves total sum, so `sumA !== sumB` fails immediately and the exact number of splits must equal `n - m`.
2. Process largest unmatched target element first using a max-heap + sorted array `q`: if `x` exists in `freq(A)`, match and consume it; otherwise split `x` into `x >> 1` and `x - (x >> 1)`.
3. Abort early if `x === 1` cannot match or `splits === 0`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Reject if sumA != sumB"]
    B --> C["Pop largest element from sorted B + split max-heap"]
    C --> D["Match in freq(A) or split into floor(x/2) and ceil(x/2)"]
```

---

## 3. Complexity
- **Time Complexity:** $O((N + M) \log(N + M))$
- **Space Complexity:** $O(N + M)$

---

## 4. Edge Cases & Boundary Conditions
- Cannot split `x = 1` further
- Remaining positive `splits` after matching means fail (`No`)

---

## 5. Reference Implementation
- Practice solution: [solutions/kevinAndNumbers.js](../solutions/kevinAndNumbers.js)
- Standalone mirror: [`solutions/kevinAndNumbers.js`](../../../../solutions/kevinAndNumbers.js)
