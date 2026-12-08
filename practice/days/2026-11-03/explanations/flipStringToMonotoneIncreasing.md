# Flip String to Monotone Increasing (LeetCode LC-926)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-926](https://leetcode.com/problems/flip-string-to-monotone-increasing/)
- **Difficulty / Rating:** Medium
- **Tags:** algorithms
- **Solution File:** `flipStringToMonotoneIncreasing.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
Minimum bit flips in binary string `s` to make all `0`s precede all `1`s (`0*1*`).

### Key Observations
1. Maintain running prefix count of `1`s (`ones`) and minimum flips (`flips`) for the prefix ending at `i`.
2. At `s[i] === "1"`, keep it at the tail (`flips` unchanged, `ones++`). At `s[i] === "0"`, either flip this `"0"` to `"1"` (`flips + 1`) or flip all prior `"1"`s (`ones`).

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Scan string left to right"]
    B --> C["If 1: increment ones"]
    C --> D["If 0: flips = min(flips + 1, ones)"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N)$
- **Space Complexity:** $O(1)$

---

## 4. Edge Cases & Boundary Conditions
- Already monotone (`"000111"`) -> `0`
- All `"1"`s or all `"0"`s -> `0`

---

## 5. Reference Implementation
- Practice solution: [solutions/flipStringToMonotoneIncreasing.js](../solutions/flipStringToMonotoneIncreasing.js)
- Standalone mirror: [`solutions/flipStringToMonotoneIncreasing.js`](../../../../solutions/flipStringToMonotoneIncreasing.js)
