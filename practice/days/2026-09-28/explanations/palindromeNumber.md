# Palindrome Number (LeetCode LC-9)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-9](https://leetcode.com/problems/palindrome-number/)
- **Difficulty / Rating:** Easy
- **Tags:** algorithms
- **Solution File:** `palindromeNumber.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Algorithm
Determine if integer `x` reads the same backward without converting to a string.

### Key Observations
1. Negative numbers and non-zero numbers ending in `0` (`x % 10 === 0 && x !== 0`) can never be palindromes.
2. Reverse only the second half of digits (`while (x > rev)`) to avoid 32-bit overflow and extra space.
3. Compare either exact match (`x === rev` for even digit count) or ignoring the middle digit (`x === Math.floor(rev / 10)` for odd digit count).

```mermaid
flowchart TD
    A["Input / Parse"] --> B["Negative or trailing zero check"]
    B --> C["Reverse half the digits"]
    C --> D["Compare halves x == rev or rev/10"]
```

---

## 3. Complexity
- **Time Complexity:** $O(\log_{10} x)$
- **Space Complexity:** $O(1)$

---

## 4. Edge Cases & Boundary Conditions
- `x = 0` returns `true`
- Negative inputs immediately return `false`
- Odd-length numbers such as `121` match via `x === Math.floor(rev / 10)`

---

## 5. Reference Implementation
- Practice solution: [solutions/palindromeNumber.js](../solutions/palindromeNumber.js)
- Standalone mirror: [`solutions/palindromeNumber.js`](../../../../solutions/palindromeNumber.js)
