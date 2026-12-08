# Slow Solution (CodeChef CC-SLOWSOLN)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-SLOWSOLN](https://www.codechef.com/problems/SLOWSOLN)
- **Difficulty / Rating:** 1003
- **Tags:** math, implementation
- **Solution File:** `slowSolution.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Maximize $\sum N_i^2$ across at most `maxT` cases with $N_i \le \text{maxN}$ and $\sum N_i \le \text{sumN}$.

### Key Observations
1. By convexity of $x^2$, concentrating weight into as many maximal `maxN` blocks as possible is strictly optimal.
2. Take `full = min(maxT, floor(sumN / maxN))` blocks of size `maxN`, plus one remainder block `(sumN - full * maxN)` if `full < maxT`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Compute full = min(maxT, floor(sumN / maxN))"]
    B --> C["Add full * maxN^2"]
    C --> D["If full < maxT, add remainder^2"]
```

---

## 3. Complexity
- **Time Complexity:** $O(1)$ per test case
- **Space Complexity:** $O(1)$

---

## 4. Edge Cases & Boundary Conditions
- `maxT * maxN <= sumN` caps blocks at `maxT` so no remainder is added
- All exact integer values fit safely inside JS Number

---

## 5. Reference Implementation
- Practice solution: [solutions/slowSolution.js](../solutions/slowSolution.js)
- Standalone mirror: [`solutions/slowSolution.js`](../../../../solutions/slowSolution.js)
