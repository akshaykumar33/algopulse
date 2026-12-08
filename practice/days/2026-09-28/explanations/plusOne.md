# Plus One (LeetCode LC-66)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-66](https://leetcode.com/problems/plus-one/)
- **Difficulty / Rating:** Easy
- **Tags:** algorithms
- **Solution File:** `plusOne.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
Increment a large non-negative integer represented as an array of digits.

### Key Observations
1. Propagate carry from least-significant digit (`length - 1`) leftward.
2. First digit `< 9` absorbs the carry (`digits[i]++`) and finishes immediately; `9` wraps to `0`.
3. If all digits were `9`, prepend `1` (`digits.unshift(1)`).

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Walk right to left"]
    B --> C["Digit < 9: increment and return"]
    C --> D["Digit == 9: set 0 and carry; prepend 1 if carry exits"]
```

---

## 3. Complexity
- **Time Complexity:** $O(N)$
- **Space Complexity:** $O(1)$ amortized (in-place)

---

## 4. Edge Cases & Boundary Conditions
- All nines (`[9,9,9] -> [1,0,0,0]`)
- Single zero (`[0] -> [1]`)

---

## 5. Reference Implementation
- Practice solution: [solutions/plusOne.js](../solutions/plusOne.js)
- Standalone mirror: [`solutions/plusOne.js`](../../../../solutions/plusOne.js)
