# Remove Bad elements (CodeChef CC-REMOVEBAD)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-REMOVEBAD](https://www.codechef.com/problems/REMOVEBAD)
- **Difficulty / Rating:** 1100
- **Tags:** codechef
- **Solution File:** `removeBadElements.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Find minimum deletions needed to make all array elements equal.

### Key Observations
1. Keeping the most frequent value untouched maximizes retained elements.
2. Since $1 \le A_i \le N$, an `Int32Array(n + 1)` tracks frequencies cleanly in $O(1)$ per element; answer is $N - \max \text{freq}$.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Count element frequencies in Int32Array(n + 1)"]
    B --> C["Track maximum frequency mx"]
    C --> D["Output n - mx"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case
- **Space Complexity:** $O(N)$

---

## 4. Edge Cases & Boundary Conditions
- All elements identical (`0` operations)
- All distinct elements (`N - 1` operations)
- $N = 1$ returns `0`

---

## 5. Reference Implementation
- Practice solution: [solutions/removeBadElements.js](../solutions/removeBadElements.js)
- Standalone mirror: [`solutions/removeBadElements.js`](../../../../solutions/removeBadElements.js)
