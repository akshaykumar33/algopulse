# Construct Target Array With Multiple Sums (LeetCode LC-1354)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-1354](https://leetcode.com/problems/construct-target-array-with-multiple-sums/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `constructTargetArrayWithMultipleSums.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Reversing the last step uniquely targets the strict maximum `maxVal`: its previous value must be `maxVal - rest` where `rest = sum - maxVal`.
2. Using modulo `prev = maxVal % rest` collapses consecutive subtractions on the same element in $O(1)$ steps while a max-heap tracks the maximum.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N + \log(\max A) \log N)$ |
| **Space Complexity** | $O(N)$ |

---

## 4. Edge Cases & Boundary Conditions
- `n === 1` is possible iff `target[0] === 1`.
- `rest === 1` immediately returns `true`; `prev === 0` (with `rest > 1`) or `maxVal <= rest` returns `false`.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/constructTargetArrayWithMultipleSums.js
```
