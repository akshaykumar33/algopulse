# Dessert Wizard (CodeChef CC-DELISH)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-DELISH](https://www.codechef.com/problems/DELISH)
- **Difficulty / Rating:** 1804
- **Tags:** codechef
- **Solution File:** `dessertWizard.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Maximize `|sum(subarray1) - sum(subarray2)|` over two disjoint contiguous subarrays.

### Key Observations
1. An optimal pair separates at some split point `i - 1 | i`, maximizing either `(leftMax - rightMin)` or `(rightMax - leftMin)`.
2. Use Kadane prefix pass (`lMax[i]`, `lMin[i]`) and reverse Kadane suffix scan (`gMax`, `gMin`) in `Float64Array`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Compute prefix max/min subarray sums left-to-right"]
    B --> C["Sweep right-to-left tracking suffix max/min sums"]
    C --> D["Take max(|lMax[i-1]-gMin|, |gMax-lMin[i-1]|)"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N)$ per test case
- **Space Complexity:** $O(N)$

---

## 4. Edge Cases & Boundary Conditions
- All negative numbers require picking least negative single element vs full negative block
- `Float64Array` safely stores sums up to $10^{14}$

---

## 5. Reference Implementation
- Practice solution: [solutions/dessertWizard.js](../solutions/dessertWizard.js)
- Standalone mirror: [`solutions/dessertWizard.js`](../../../../solutions/dessertWizard.js)
