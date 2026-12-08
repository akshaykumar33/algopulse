# Maximum Score (CodeChef CC-MXSCWN)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-MXSCWN](https://www.codechef.com/problems/MXSCWN)
- **Difficulty / Rating:** 843
- **Tags:** codechef
- **Solution File:** `maximumScore.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Choose all `A[i]` except one index replaced with `B[i]` to maximize total score.

### Key Observations
1. Every index except the chosen swap contributes `A[i]`, and the swapped index changes the total by `B[i] - A[i]` (i.e. loss `A[i] - B[i]`).
2. Maximizing the total reduces to picking the index minimizing `A[i] - B[i]` and outputting `sum(A) - minLoss`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Compute sum of A[i]"]
    B --> C["Find min(A[i] - B[i]) across all indices"]
    C --> D["Output sum - minLoss"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case
- **Space Complexity:** $O(N)$

---

## 4. Edge Cases & Boundary Conditions
- When `B[i] > A[i]`, `minLoss` is negative so total exceeds `sum(A)`
- All equal values (`sum(A)`)

---

## 5. Reference Implementation
- Practice solution: [solutions/maximumScore.js](../solutions/maximumScore.js)
- Standalone mirror: [`solutions/maximumScore.js`](../../../../solutions/maximumScore.js)
