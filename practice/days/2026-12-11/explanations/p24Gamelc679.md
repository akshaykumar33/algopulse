# 24 Game (LeetCode LC-679)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-679](https://leetcode.com/problems/24-game/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `p24Gamelc679.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Represent every value as an exact rational pair `[numerator, denominator]` instead of floating-point numbers to eliminate precision drift.
2. Recursively pick every unordered pair `(i, j)`, replace them with each of the up to 6 arithmetic results (`a+b, a-b, b-a, a*b, a/b, b/a` with non-zero divisor checks), and recurse on `len - 1` items.
3. At `len === 1`, check `d !== 0 && n === 24 * d`.

```mermaid
flowchart TD
    A["Convert cards to [v, 1] pairs"] --> B{"len == 1?"}
    B -- Yes --> C["Return d != 0 && n == 24 * d"]
    B -- No --> D["Pick i < j; generate 6 rational results"]
    D --> E["Recurse on remaining len - 1 pairs"]
```

---

## 3. Algorithmic Complexity

| Dimension | Bound | Proof & Rationale |
|---|:---:|---|
| **Time Complexity** | $O(1)$ | Bounded search tree of `4 -> 3 -> 2 -> 1` cards (`< 1ms`). |
| **Space Complexity** | $O(1)$ | Recursion depth at most `4`. |

---

## 4. Edge Cases & Boundary Conditions
- Division yielding intermediate fractions like `[3, 3, 8, 8]` -> `8 / (3 - 8/3) = 24`.
- Guard division by zero (`n2 !== 0`, `n1 !== 0`).
- No unary minus and no digit concatenation permitted.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/p24Gamelc679.js
```
