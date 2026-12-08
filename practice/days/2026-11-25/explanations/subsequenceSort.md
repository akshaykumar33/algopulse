# Subsequence Sort (CodeChef CC-ORSUBSORT)

## 1. Problem Overview
- **Platform:** CodeChef
- **Problem ID:** [CC-ORSUBSORT](https://www.codechef.com/problems/ORSUBSORT)
- **Difficulty / Rating:** 1821
- **Tags:** codechef
- **Solution File:** `subsequenceSort.js`
- **Starter Template:** `templates/codechef.js`

---

## 2. Core Intuition & Algorithm
Find minimum power-of-2 OR mask `M` (or `0`) applied to subsegments to make array non-decreasing.

### Key Observations
1. Adding higher bit `k` in `M = (1 << (k + 1)) - 1` monotonically relaxes sorting feasibility; first test `-1` (already sorted -> `0`), then binary search the lowest highest-bit `b` in `[0..30]`.
2. In feasibility check `canSort(a, n, b)`, greedily build the minimal non-decreasing value `prev <= x | M` by clearing unnecessary low bits of `prev` below the highest excess bit where `x` already exceeds `prev`.

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Check if already sorted (answer 0)"]
    B --> C["Binary search highest modifiable bit b in [0..30]"]
    C --> D["Greedily enforce minimal valid value >= prev per element"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N \log 30)$ per test case
- **Space Complexity:** $O(N)$

---

## 4. Edge Cases & Boundary Conditions
- Already sorted array returns `0` instead of `1`
- Uses unsigned bitmasks up to bit `30` via `Math.clz32`

---

## 5. Reference Implementation
- Practice solution: [solutions/subsequenceSort.js](../solutions/subsequenceSort.js)
- Standalone mirror: [`solutions/subsequenceSort.js`](../../../../solutions/subsequenceSort.js)
