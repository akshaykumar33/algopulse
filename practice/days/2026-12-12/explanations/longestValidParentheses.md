# Longest Valid Parentheses (LeetCode LC-32)

## 1. Problem Overview
- **Platform:** LeetCode
- **Problem ID:** [LC-32](https://leetcode.com/problems/longest-valid-parentheses/)
- **Difficulty / Rating:** Hard
- **Tags:** algorithms
- **Solution File:** `longestValidParentheses.js`
- **Starter Template:** `templates/leetcode.js`

---

## 2. Core Intuition & Mathematical Rationale
### Key Observations
1. Two linear scans (`left -> right` resetting when `right > left`, and `right -> left` resetting when `left > right`) cover all valid balanced substrings.
2. The forward pass catches substrings limited by excess `)`, and the backward pass catches substrings inside segments with excess `(`.

---

## 3. Algorithmic Complexity

| Dimension | Bound |
|---|:---:|
| **Time Complexity** | $O(N)$ |
| **Space Complexity** | $O(1)$ |

---

## 4. Edge Cases & Boundary Conditions
- Empty string returns `0`.
- Strings with unclosed `(` like `(()` are caught on the backward pass.

---

## 5. Idiomatic Implementation
```javascript
// Reference: solutions/longestValidParentheses.js
```
