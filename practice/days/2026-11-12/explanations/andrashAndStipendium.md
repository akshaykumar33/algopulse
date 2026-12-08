# Andrash and Stipendium (CodeChef CC-EGRANDR)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-EGRANDR](https://www.codechef.com/problems/EGRANDR)
- **Difficulty / Rating:** 1299
- **Tags:** codechef
- **Solution File:** `andrashAndStipendium.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Check if exam scores (`2..5`) have no fail (`2`), at least one `5`, and GPA $\ge 4.0$.

### Key Observations
1. Track booleans `has2` and `has5` alongside exact integer total `sum`.
2. Comparing `sum >= 4 * n` eliminates floating-point precision error on average $\ge 4.0$.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Accumulate score sum and flags for 2 and 5"]
    B --> C["Verify !has2 && has5 && sum >= 4*n"]
    C --> D["Output Yes or No"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case
- **Space Complexity:** $O(1)$

---

## 4. Edge Cases & Boundary Conditions
- All `4`s (`sum = 4n`) fails because `has5` is false
- Any `2` fails immediately even with high average

---

## 5. Reference Implementation
- Practice solution: [solutions/andrashAndStipendium.js](../solutions/andrashAndStipendium.js)
- Standalone mirror: [`solutions/andrashAndStipendium.js`](../../../../solutions/andrashAndStipendium.js)
