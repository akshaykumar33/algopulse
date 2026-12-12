# Number of Digit One (LeetCode LC-233)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-233](https://leetcode.com/problems/number-of-digit-one/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `numberOfDigitOne.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Count occurrences of digit `1` independently at each decimal place value `p = 1, 10, 100, ... <= n`.
2. Split `n` around place `p` into `high = Math.floor(n / (p * 10))`, `cur = Math.floor(n / p) % 10`, and `low = n % p`.
3. Depending on `cur`: `0` contributes `high * p`, `1` contributes `high * p + low + 1`, and `>= 2` contributes `(high + 1) * p`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(\log_{10} n)$ |
| **Space Complexity** | $O(1)$ |

---

## 4. Edge Cases & Boundary Conditions
- `n = 0` skips the loop and returns `0`.
- `n = 10^9` keeps `p * 10 <= 10^{10}`, safely within JS exact integers.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/numberOfDigitOne.js
```